import { COMPARISON_ROWS } from '../data/debateData';

const CRAFT_IMAGE = '/src/assets/images/craft_vs_compute_1798206483841.jpg';

export function ComparisonMatrix() {
  return (
    <section
      id="doi-chieu"
      className="bg-[#f3f1ec] border-y border-stone-200 py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
            06 · Đối chiếu đa chiều
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-900 leading-tight mb-5 [text-wrap:balance]">
            Bốn lăng kính gặp nhau ở cùng một nút thắt
          </h2>
          <p className="text-base leading-[1.78] text-stone-700 max-w-[62ch] mb-6">
            Dù xuất phát từ góc nhìn hoài nghi tính toán, phê phán triết học hay kỹ
            thuật hệ thống, cả bốn ý kiến đều tránh lối nói thần thánh hóa AI. Điểm
            chênh lệch lớn nhất nằm ở câu hỏi: vấn đề hiện tại là giới hạn cố hữu của
            tính toán xác suất, hay là bài toán quản trị và giải mã khi công nghệ tăng
            tốc quá nhanh?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-stone-200">
            <div>
              <p className="text-xs font-semibold text-stone-900 mb-1">
                Điểm đồng thuận chung
              </p>
              <p className="text-sm leading-relaxed text-stone-600">
                AI không hiểu nghĩa theo trải nghiệm sống, không vận hành ngẫu nhiên vô
                lối, và hiện vẫn thiếu cơ chế tự kiểm chứng độc lập bên trong.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-900 mb-1">
                Khoảng cách chưa khép lại
              </p>
              <p className="text-sm leading-relaxed text-stone-600">
                Một bên nhìn quy mô tính toán như vòng lặp khép kín; bên kia tin giải
                mã cơ chế và hộp cát ngoài mô hình đủ tạo năng lực làm chủ thực chất.
              </p>
            </div>
          </div>
        </div>

        <figure className="lg:col-span-5 flex flex-col">
          <div className="flex-1 min-h-[260px] bg-stone-200 overflow-hidden">
            <img
              src={CRAFT_IMAGE}
              alt="Bánh răng thép hàn thủ công đặt cạnh tảng đá cuội đối lập với ống kính quang học và compa kỹ thuật trên bề mặt bê tông"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-xs font-serif italic text-stone-500 mt-3">
            Hình 2 — Ẩn dụ trực quan cho cuộc tranh luận: tri thức chế tác từ va chạm
            vật lý đối chiếu với công cụ đo lường và tối ưu chính xác.
          </figcaption>
        </figure>
      </div>

      {/* Hairline-divided comparative table */}
      <div className="overflow-x-auto border-t border-b border-stone-900">
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-300 text-xs text-stone-500">
              <th className="py-4 pr-6 font-medium uppercase tracking-wider w-[18%]">
                Trục phân tích
              </th>
              <th className="py-4 px-4 font-semibold text-stone-900 w-[20.5%]">
                Ý kiến 01 <span className="font-normal text-stone-500">· 1h trước</span>
              </th>
              <th className="py-4 px-4 font-semibold text-stone-900 w-[20.5%]">
                Ý kiến 02 <span className="font-normal text-stone-500">· 4h trước</span>
              </th>
              <th className="py-4 px-4 font-semibold text-stone-900 w-[20.5%]">
                Ý kiến 03 <span className="font-normal text-stone-500">· 20:10</span>
              </th>
              <th className="py-4 pl-4 font-semibold text-stone-900 w-[20.5%]">
                Ý kiến 04 <span className="font-normal text-stone-500">· 18:45</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 text-sm leading-relaxed">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.axis} className="align-top">
                <th
                  scope="row"
                  className="py-5 pr-6 font-medium text-stone-900"
                >
                  {row.axis}
                </th>
                <td className="py-5 px-4 text-stone-700">{row.c1}</td>
                <td className="py-5 px-4 text-stone-700">{row.c2}</td>
                <td className="py-5 px-4 text-stone-700">{row.c3}</td>
                <td className="py-5 pl-4 text-stone-700">{row.c4}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
    </section>
  );
}
