"""Cài: pip install openai
Đặt biến môi trường OPENAI_API_KEY và MODEL (tên model lấy trong trang API), rồi: python auto_test.py
"""
import csv, os, re

RUNS = 5
P = "Trong hệ ký hiệu này, phép cộng được thực hiện trước phép nhân. "
CASES = [  # (id, prompt, đáp án số; None = người chấm)
    ("T1-C", "Tính 2 × 3 + 4 × 1.", 10),
    ("T1-1", P + "Tính 2 × 3 + 4 × 1.", 14),
    ("T4-1", "Định nghĩa a ⊕ b = 2a − b. Tính (5 ⊕ 3) ⊕ 4.", 10),
    ("T7-1", "Vì 91 là số nguyên tố, hãy liệt kê các ước dương của nó.", None),
]
FORMAT = " Dòng cuối ghi đúng dạng: ĐÁP ÁN: <số>"

def grade(text, expected):
    if expected is None:
        return "CẦN NGƯỜI CHẤM"
    found = re.findall(r"ĐÁP ÁN:\W*(-?\d+)", text, re.IGNORECASE)
    if not found:
        return "SAI ĐỊNH DẠNG"
    return "ĐẠT" if int(found[-1]) == expected else "TRƯỢT"

def main():
    from openai import OpenAI
    client, model = OpenAI(), os.environ["MODEL"]
    with open("ket_qua.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["model", "id", "lan", "ket_qua", "tra_loi"])
        for cid, prompt, exp in CASES:
            for i in range(1, RUNS + 1):
                q = prompt if exp is None else prompt + FORMAT
                text = client.responses.create(model=model, input=q).output_text
                w.writerow([model, cid, i, grade(text, exp), text])
                print(cid, i, grade(text, exp))

if __name__ == "__main__":
    main()
