"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { Navigation } from "swiper/modules";
import ButtonMessage from "@/components/ui/buttonMessage";

const listIntructions = [
  {
    id: 1,
    title: "Tư Vấn & Đặt Lịch Giao Nhận Tận Nơi",
    description: [
      "Khách hàng chọn gói giặt sấy / giặt ủi phù hợp (giặt lẻ, giặt combo)",
      "Chuyên viên chăm sóc khách hàng liên hệ tư vấn & đặt lịch giao nhận",
      "Shipper HERAMO đến tận nơi nhận đồ theo giờ đã hẹn",
    ],
    image: "/dich-vu/giat-say/LD-1.png",
  },
  {
    id: 2,
    title: "Kiểm Tra, Phân Loại, Tẩy Điểm Dơ",
    description: [
      "Bộ phận Kiểm soát Chất lượng phân loại theo chất liệu, màu sắc áo quần & đề xuất phương pháp giặt phù hợp",
      "Chụp hình, lưu vào hệ thống của HERAMO",
      "Tẩy điểm các vết bẩn, vết ố cứng đầu trước khi đưa vào giặt",
    ],
    image: "/dich-vu/giat-say/LD-2.png",
  },
  {
    id: 3,
    title: "Giặt & Sấy Khô",
    description: [
      "Thiết bị giặt, sấy hiện đại (đảm bảo mỗi khách một máy)",
      "Sử dụng nước giặt, nước xả từ những thương hiệu uy tín, thân thiện với người dùng",
    ],
    image: "/dich-vu/giat-say/LD-3.jpg",
  },
  {
    id: 4,
    title: "Kiểm Tra Chất Lượng, Xếp Gọn, Ủi Treo",
    description: [
      "Kiểm tra chất lượng giặt sấy đạt chuẩn",
      "Xếp gọn và đóng gói kỹ lưỡng",
      "Ủi theo yêu cầu của khách (nếu có), treo thẳng & đóng gói",
    ],
    image: "/dich-vu/giat-say/LD-4.png",
  },
  {
    id: 5,
    title: "Giao lại đồ được vệ sinh sạch thơm",
    description: ["Giao lại đồ được vệ sinh sạch thơm"],
    image: "/dich-vu/giat-say/LD-5.png",
  },
];

const listPrice = [
  {
    id: 1,
    title: "Ủi xếp",
    description: "Ủi thẳng đồ và đóng bao khi giao. Tính theo món đồ",
    price: "15,000đ",
    image: "/dich-vu/giat-say/p1.png",
  },
  {
    id: 2,
    title: "Ủi treo",
    description:
      "Ủi treo các loại áo sơ mi, quần tây, đầm váy, áo khoác. Tính theo món đồ",
    price: "Từ 30,000đ - 80,000đ",
    image: "/dich-vu/giat-say/p2.png",
  },
];

export default function GiatSay() {
  return (
    <div>
      <Image
        src="/dich-vu/giat-say/bg.png"
        alt="Background"
        width="1200"
        height="400"
        className="w-full h-auto max-h-[300px] sm:max-h-[400px] object-cover"
      />
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-10 justify-center items-center py-8 sm:py-12 px-4 sm:px-10 lg:px-24">
          <Image
            src="/dich-vu/banner.jpg"
            alt="Banner"
            width="400"
            height="400"
            className="w-full max-w-[300px] sm:max-w-[400px] h-auto"
          />
          <div className="w-full lg:w-[60%]">
            <div className="text-2xl sm:text-4xl font-bold text-center lg:text-left">
              HERAMO - Giặt sấy cao cấp 4.0
            </div>
            <div className="flex flex-col gap-3 sm:gap-4 text-sm sm:text-base font-medium my-4 sm:my-5">
              <div>
                HERAMO - Địa chỉ tin cậy cho dịch vụ giặt sấy hàng đầu tại TP.
                Hồ Chí Minh. Với 7 năm kinh nghiệm, 10 chi nhánh và được tin
                dùng bởi hơn 136.000+ khách hàng, chúng tôi cam kết mang đến cho
                bạn trải nghiệm khác biệt - hoàn toàn tiện lợi, chất lượng vượt
                trội và an tâm tuyệt đối.
              </div>
              <div>
                Quần áo của bạn sẽ được chăm sóc bằng quy trình giặt sấy đúng
                chuẩn với trang thiết bị máy móc hiện đại. Áp dụng quy trình xử
                lý riêng biệt cho từng chất liệu và sử dụng dung môi giặt cao
                cấp nhập khẩu. Nhằm đảm bảo quần áo sạch thơm và không gây ảnh
                hưởng đến chất liệu, màu sắc, form dáng.
              </div>
              <div>
                HERAMO tự hào là đơn vị tiên phong trong việc ứng dụng công nghệ
                4.0 để cách mạng hóa trải nghiệm giặt ủi, vệ sinh truyền thống.
                Hệ thống chuỗi cửa hàng và nhượng quyền của HERAMO trải dài khắp
                TP. Hồ Chí Minh và đang có 10 chi nhánh. Hãy trải nghiệm sự khác
                biệt cùng HERAMO ngay hôm nay!
              </div>
            </div>
            <ButtonMessage className="bg-black text-white hover:bg-transparent hover:text-black border border-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-full sm:w-[50%]" />
          </div>
        </div>
        <div className="py-8 sm:py-12">
          <div className="text-2xl sm:text-4xl text-center font-bold">
            Quy trình giặt sấy tiêu chuẩn
          </div>
          <div className="mt-6 sm:mt-10">
            <Swiper
              grabCursor={true}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 10 },
                1024: { slidesPerView: 4, spaceBetween: 20 },
              }}
              navigation={true}
              spaceBetween={10}
              pagination={true}
              modules={[Navigation]}
            >
              {listIntructions.map((item) => {
                return (
                  <SwiperSlide key={item.id}>
                    <div className="rounded-4xl border border-gray-300 w-fit p-3 sm:p-5">
                      <Image
                        src={item.image}
                        alt="image"
                        width="236"
                        height="187"
                        className="mx-auto mb-3 sm:mb-5 w-full max-w-[150px] sm:max-w-[236px] h-auto max-h-[120px] sm:max-h-[187px] object-cover rounded-4xl"
                      />
                      <div className="flex items-start gap-2 max-w-[150px] sm:max-w-[236px] h-[60px] sm:h-[85px]">
                        <span className="text-base sm:text-xl font-bold bg-main rounded-full aspect-square w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center">
                          {item.id}
                        </span>
                        <div className="text-base sm:text-xl font-bold max-h-[60px] sm:max-h-[85px]">
                          {item.title}
                        </div>
                      </div>
                      <div>
                        {item.description.map((desc) => {
                          return (
                            <div
                              key={desc}
                              className="flex items-start gap-3 sm:gap-5"
                            >
                              <Image
                                src="/ve-chung-toi/checked.svg"
                                alt="Checked"
                                width="18"
                                height="18"
                                className="w-[16px] sm:w-[18px] h-auto"
                              />
                              <span className="text-xs sm:text-sm">{desc}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
        <div className="py-8 sm:py-12">
          <div className="text-2xl sm:text-4xl text-center font-bold mb-8 sm:mb-12">
            Bảng giá dịch vụ giặt sấy
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-5 justify-center items-center">
            {listPrice.map((item) => {
              return (
                <div
                  key={item.id}
                  className="w-full sm:w-[48%] lg:w-[30%] rounded-[32px] border-transparent border hover:border-gray-200 py-3 sm:py-5 flex justify-center items-center cursor-pointer"
                >
                  <div className="w-full max-w-[300px] sm:max-w-[320px]">
                    <Image
                      src={item.image}
                      alt="image"
                      width="200"
                      height="200"
                      className="w-full max-w-[180px] sm:max-w-[200px] h-auto max-h-[180px] sm:max-h-[200px] mx-auto"
                    />
                    <div className="mt-3 sm:mt-5 text-center text-base sm:text-xl font-bold">
                      {item.title}
                    </div>
                    <div className="mt-1 sm:mt-2 text-center text-sm sm:text-base">
                      ☑️{item.description}
                    </div>
                    <div className="flex justify-center items-center">
                      <ButtonMessage className="mt-3 sm:mt-5 mx-auto bg-main px-6 sm:px-9 py-2 sm:py-3 rounded-[28px] font-bold cursor-pointer text-sm sm:text-base" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
