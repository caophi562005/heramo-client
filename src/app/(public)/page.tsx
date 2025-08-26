"use client";

import Comment from "@/components/comment";
import Stores from "@/components/stores";
import Image from "next/image";
import Communication from "@/components/communication";
import Services from "@/components/services";
import DownloadApp from "@/components/dowload-app";
import { useAuthStore } from "@/lib/zustand";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ButtonOrder from "@/components/ui/buttonOrder";

function Home() {
  const { setOpenAuth } = useAuthStore();
  const searchParams = useSearchParams();
  const reqLogin = searchParams.get("login");
  useEffect(() => {
    if (reqLogin) {
      setOpenAuth(true);
    }
  }, [reqLogin, setOpenAuth]);
  return (
    <main className="relative">
      <div className="bg-[url('/home/bg-1.png')] bg-no-repeat bg-cover min-h-[600px] px-4 sm:min-h-[960px]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between pt-10 sm:pt-15">
          <div className="w-full sm:w-[41%] text-center sm:text-left">
            <div className="text-2xl sm:text-4xl font-bold">
              Hệ thống nhượng quyền & ứng dụng giặt ủi vệ sinh cao cấp 4.0
            </div>
            <div className="text-base sm:text-xl mt-3">
              HERAMO (phát âm "hê-ra-mô") ra đời từ 2017 bởi những chuyên gia
              hàng đầu trong ngành công nghệ & dịch vụ, với tầm nhìn trở thành
              công ty số một trong ngành giặt ủi vệ sinh cao cấp. Tới nay HERAMO
              đã phát triển trở thành thương hiệu dẫn đầu trong ngành, với 10
              chi nhánh trải khắp thành phố Hồ Chí Minh, 136.000+ khách hàng tin
              dùng cùng với hệ thống công nghệ mạnh mẽ. HERAMO cung cấp đầy đủ
              các dịch vụ: vệ sinh spa giày, giặt hấp đồ hiệu, spa túi xách,
              giặt ủi, vệ sinh sofa, nệm, rèm, thảm & máy lạnh. Chúng tôi luôn
              cam kết mang đến trải nghiệm tuyệt vời với chất lượng cao cấp,
              tiện lợi & tuyệt đối an tâm cho quý khách hàng.
            </div>
            <ButtonOrder>
              <button className="mt-5 text-black hover:text-white w-full sm:w-[70%] text-base sm:text-xl py-2 sm:py-3 rounded-[28px] font-medium cursor-pointer border-2 border-black">
                ĐẶT LỊCH DỊCH VỤ NGAY
              </button>
            </ButtonOrder>
            <button className="mt-3 text-white bg-black hover:bg-main w-full sm:w-[70%] text-base sm:text-xl py-2 sm:py-3 rounded-[28px] font-medium cursor-pointer border-2 border-black">
              TẢI ỨNG DỤNG
            </button>
            <div className="flex justify-center sm:justify-start gap-4 sm:gap-6 mt-6 sm:mt-10">
              <Image
                src="/app-store.svg"
                alt="AppStore"
                width="0"
                height="0"
                sizes="100vw"
                className="w-[40%] sm:w-[30%] h-auto"
              />
              <Image
                src="/google-play.svg"
                alt="GooglePlay"
                width="0"
                height="0"
                sizes="100vw"
                className="w-[40%] sm:w-[30%] h-auto"
              />
            </div>
          </div>
          <div className="w-full sm:w-[50%] mt-6 sm:mt-0">
            <Image
              src="/home/phone-banner-desktop.png"
              alt="Banner"
              width="0"
              height="0"
              sizes="100vw"
              className="w-full h-auto max-h-[400px] sm:max-h-[552px]"
            />
          </div>
        </div>
      </div>
      <div>
        <Services />
      </div>
      <div>
        <Comment />
      </div>
      <div>
        <Communication />
      </div>
      <div>
        <DownloadApp />
      </div>
      <div>
        <Stores />
        <div className="mb-12">
          <div className="text-2xl sm:text-4xl text-center font-bold">
            Bạn muốn mở một{" "}
            <span className="text-main"> cửa hàng nhượng quyền?</span>
          </div>
          <div className="w-[90%] sm:w-[50%] mx-auto text-center text-base sm:text-xl mt-5 mb-10">
            Hệ thống cửa hàng nhượng quyền giặt ủi, giặt hấp, giặt giày, vệ sinh
            cao cấp với 10 chi nhánh tại Hồ Chí Minh. Tiết kiệm 90% thời gian
            vận hành. Hoàn vốn trong 15-18 tháng. Được cố vấn bởi chuyên gia
            nhượng quyền Nguyễn Phi Vân
          </div>
          <div className="flex justify-center items-center">
            <button className="bg-black text-white px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-[30%]">
              TÌM HIỂU THÊM
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[url('/home/bg-2.svg')] bg-repeat-round min-h-[600px] px-4 sm:px-10">
        <div className="flex flex-col sm:flex-row justify-center items-center">
          <div className="w-full sm:w-[60%]">
            <Image
              src="/home/quality-banner.png"
              width="733"
              height="725"
              alt="bg-2"
              className="w-full h-auto lg:block"
            />
          </div>
          <div className="flex flex-col gap-5 w-full sm:w-[40%] text-center sm:text-left">
            <div className="text-2xl sm:text-4xl font-bold">Chất lượng</div>
            <div className="text-base sm:text-2xl">
              <div className="font-medium">
                Được tin dùng bởi hơn{" "}
                <span className="text-main">136.000+</span> khách hàng.
              </div>
              <div className="font-normal">
                Máy móc dung dịch hiện đại, chuyên gia giặt ủi vệ sinh lành nghề
                tận tâm
              </div>
            </div>
            <button className="bg-black text-white border border-black hover:bg-transparent hover:text-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-full sm:w-[70%] mx-auto sm:mx-0">
              ĐẶT DỊCH VỤ NGAY
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[url('/home/bg-2.svg')] bg-repeat-round h-fit px-4 sm:px-10">
        <div className="flex flex-col sm:flex-row justify-center items-center">
          <div className="w-full sm:w-[50%]">
            <Image
              src="/home/convenient-banner.png"
              width="733"
              height="725"
              alt="bg-2"
              className="w-full h-auto lg:block"
            />
          </div>
          <div className="flex flex-col gap-5 w-full sm:w-[50%] text-center sm:text-left">
            <div className="text-2xl sm:text-4xl font-bold">Tiện lợi</div>
            <div className="text-base sm:text-2xl">
              <div className="font-medium">
                Đặt dịch vụ đa kênh, giao nhận tận nơi
              </div>
              <div className="font-normal">
                Giao nhận từ 09:00 - 21:00 khắp các quận Tp.HCM, hoặc tại hệ
                thống cửa hàng HERAMO
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[url('/home/bg-3.png')] bg-repeat-round bg-auto px-4 sm:px-10">
        <div className="flex flex-col sm:flex-row justify-evenly items-center">
          <div className="flex flex-col gap-5 w-full sm:w-[30%] text-center sm:text-left">
            <div className="text-2xl sm:text-4xl font-bold">An tâm</div>
            <div className="text-base sm:text-2xl">
              <div className="font-normal">
                Theo dõi đơn hàng mọi lúc mọi nơi. Thảnh thơi tận hưởng cuộc
                sống
              </div>
            </div>
            <button className="bg-black text-white px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-full sm:w-[70%] mx-auto sm:mx-0">
              TẢI ỨNG DỤNG
            </button>
          </div>
          <div className="w-full sm:w-[50%] flex justify-end mt-6 sm:mt-0">
            <Image
              src="/home/hassle-free-banner.png"
              width="677"
              height="776"
              alt="bg-2"
              className="w-full h-auto lg:block"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Home />
    </Suspense>
  );
}
