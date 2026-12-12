import json
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
from google.genai import types

load_dotenv()

app = FastAPI(title="NETRASA API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://netrasa.vercel.app",
    "https://netrasa-rokv.vercel.app",
    ],
    allow_origin_regex=r"https://netrasa-rokv-[a-z0-9]+-netrasa\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PesanChat(BaseModel):
    tipe: str
    isi: str

class ChatRequest(BaseModel):
    pesan: str
    riwayat: list[PesanChat] = []

class PenilaianRequest(BaseModel):
    indikator: str
    jawaban: str


@app.get("/")
def beranda():
    return {
        "pesan": "Backend NETRASA berhasil dijalankan!"
    }

@app.post("/chat")
def chat(request: ChatRequest):
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="Gemini API Key belum dikonfigurasi."
        )

    try:
        client = genai.Client(api_key=api_key)

        instruksi = """
Kamu adalah NETRASA Study Assistant,
pendamping belajar matematika untuk siswa.

Materi utama: Bruto, Tara, dan Netto.

Bantu siswa memahami konsep melalui petunjuk bertahap.
Jangan langsung memberikan jawaban akhir sebelum siswa
mencoba, kecuali siswa meminta penjelasan lengkap.

Gunakan bahasa Indonesia sederhana dan ramah.

Rumus:
Netto = Bruto - Tara
Bruto = Netto + Tara
Tara = Bruto - Netto

Pastikan rumus dan perhitungan matematika benar.
Periksa satuan dan gunakan koma untuk bilangan desimal.
Arahkan pertanyaan di luar topik kembali ke materi utama.
"""

        isi_percakapan = []

        for item in request.riwayat:
            isi_percakapan.append(
                types.Content(
                    role="model" if item.tipe == "assistant" else "user",
                    parts=[types.Part(text=item.isi)]
                )
            )

        isi_percakapan.append(
            types.Content(
                role="user",
                parts=[types.Part(text=request.pesan)]
            )
        )

        response = client.models.generate_content(
            model="gemini-3.1-flash-lite",
            contents=isi_percakapan,
            config=types.GenerateContentConfig(
                system_instruction=instruksi
            )
        )

        return {
            "jawaban": response.text
        }

    except Exception as error:
        print("Kesalahan Gemini:", error)

        raise HTTPException(
            status_code=500,
            detail="Study Assistant sedang mengalami kendala."
        )

@app.post("/nilai")
def nilai_jawaban(request: PenilaianRequest):
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="Gemini API Key belum dikonfigurasi."
        )

    rubrik = {
        "Mathematical Reasoning": {
            "bobot": [1, 1, 1, 1, 2],
            "kriteria": [
                "Mengidentifikasi kebutuhan membandingkan netto kedua toko.",
                "Menjelaskan hubungan netto = bruto - tara.",
                "Menghitung netto toko A: 5 - 0,2 = 4,8 kg.",
                "Menghitung netto toko B: 5,2 - 0,5 = 4,7 kg.",
                "Menyimpulkan toko A lebih tepat karena 4,8 kg lebih besar daripada 4,7 kg."
            ]
        },
        "Formulating Situations Mathematically": {
            "bobot": [1, 1, 1, 1, 1, 1],
            "kriteria": [
                "Mengidentifikasi netto 8 kg dan tara 0,25 kg.",
                "Mengidentifikasi bruto sebagai besaran yang ditanyakan.",
                "Memahami hubungan bruto, netto, dan tara.",
                "Membentuk model bruto = netto + tara.",
                "Melakukan substitusi 8 + 0,25.",
                "Memperoleh hasil bruto 8,25 kg."
            ]
        },
        "Employing Mathematical Concepts, Facts, and Procedures": {
            "bobot": [1, 1, 1, 1, 1, 1],
            "kriteria": [
                "Mengidentifikasi bruto 25 kg dan tara 1,5 kg.",
                "Mengenali hubungan bruto, netto, dan tara.",
                "Menghitung netto 25 - 1,5 = 23,5 kg.",
                "Menuliskan rumus persentase tara = tara / bruto x 100%.",
                "Memasukkan nilai 1,5 dan 25 ke dalam perhitungan.",
                "Memperoleh persentase tara sebesar 6%."
            ]
        },
        "Interpreting, Applying, and Evaluating Mathematical Outcomes": {
            "bobot": [1, 1, 1, 1, 1, 1],
            "kriteria": [
                "Mengidentifikasi bruto 1,2 kg dan tara 0,2 kg.",
                "Menjelaskan bahwa netto merupakan berat isi tanpa kemasan.",
                "Menggunakan rumus netto = bruto - tara.",
                "Menghitung 1,2 - 0,2 = 1 kg.",
                "Menyatakan bahwa perhitungan Raka salah.",
                "Menjelaskan bahwa bruto harus dikurangi tara, bukan dijumlahkan."
            ]
        }
    }

    data_rubrik = rubrik.get(request.indikator)

    if not data_rubrik:
        raise HTTPException(
            status_code=400,
            detail="Indikator soal tidak dikenali."
        )

    instruksi = f"""
Kamu adalah penilai jawaban matematika NETRASA.

Tugasmu menilai jawaban siswa berdasarkan rubrik berikut.

INDIKATOR:
{request.indikator}

RUBRIK DAN BOBOT:
{json.dumps(data_rubrik, ensure_ascii=False)}

JAWABAN SISWA:
{request.jawaban}

ATURAN PENILAIAN:
1. Nilai setiap kriteria secara terpisah.
2. Berikan nilai penuh jika kriteria dipenuhi dengan benar.
3. Berikan nilai 0 jika kriteria tidak dipenuhi atau salah.
4. Jangan memberikan nilai hanya karena siswa menyebutkan
   kata kunci atau angka tanpa hubungan matematis yang benar.
5. Terima variasi kalimat yang memiliki makna matematis sama.
6. Periksa ketepatan rumus, operasi, hasil, dan satuan.
7. Jangan menganggap hasil akhir yang benar sebagai bukti
   bahwa semua langkah pengerjaan benar.
8. Jangan mengarang langkah yang tidak ditulis siswa.
9. Jangan memberikan nilai melebihi bobot setiap tahap.
10. Gunakan bahasa Indonesia yang sederhana dan objektif.

KELUARAN:
Berikan JSON valid saja dengan struktur:
{{
  "nilai_tahap": [angka untuk setiap tahap],
  "alasan_tahap": ["alasan tahap 1", "alasan tahap 2"],
  "umpan_balik": "komentar singkat untuk siswa"
}}

Nilai setiap tahap harus bilangan bulat dari 0 sampai bobot tahap.
Jumlah elemen harus sama dengan jumlah tahap rubrik.
"""

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model="gemini-3.1-flash-lite",
            contents=instruksi,
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )

        hasil_ai = json.loads(response.text)

        nilai_tahap = hasil_ai.get("nilai_tahap", [])
        alasan_tahap = hasil_ai.get("alasan_tahap", [])

        if (
            len(nilai_tahap) != len(data_rubrik["bobot"])
            or len(alasan_tahap) != len(data_rubrik["bobot"])
        ):
            raise ValueError("Jumlah tahap penilaian tidak sesuai.")

        nilai_aman = []

        for nilai, bobot in zip(
            nilai_tahap,
            data_rubrik["bobot"]
        ):
            if isinstance(nilai, bool) or not isinstance(nilai, int):
                raise ValueError("Format nilai tidak valid.")

            nilai_aman.append(max(0, min(nilai, bobot)))

        return {
            "nilai_tahap": nilai_aman,
            "bobot": data_rubrik["bobot"],
            "alasan_tahap": alasan_tahap,
            "total_skor": sum(nilai_aman),
            "skor_maksimal": sum(data_rubrik["bobot"]),
            "umpan_balik": hasil_ai.get("umpan_balik", "")
        }

    except Exception as error:
        print("Kesalahan penilaian Gemini:", error)

        raise HTTPException(
            status_code=500,
            detail="Penilaian otomatis sedang mengalami kendala."
        )