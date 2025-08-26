import Image from "next/image";

export default function DownloadApp() {
  return (
    <div className="flex flex-col lg:grid lg:grid-cols-2 bg-[url('/home/phone-tien-trinh.jpg')] bg-center bg-no-repeat bg-cover h-auto min-h-[600px] px-4 sm:px-24 my-12 mt-[-48px]">
      <div className="col-span-1 col-start-1 self-center lg:self-end">
        <Image
          src={"/home/homescreen.png"}
          alt="home-screen"
          width="565"
          height="976"
          className="w-full max-w-[400px] sm:max-w-[565px] h-auto mx-auto"
        />
      </div>
      <div className="col-span-1 col-start-2 self-center lg:self-end h-full flex flex-col justify-center items-center gap-6 sm:gap-15 mt-6 lg:mt-0">
        <div className="text-2xl sm:text-4xl font-bold text-center">
          Tải App Ngay - Ưu Đãi Về Tay!
        </div>
        <div className="text-base sm:text-xl mt-2 text-center">
          Đặt tất cả dịch vụ giặt ủi, vệ sinh nhanh chóng. Theo dõi đơn hàng,
          hình ảnh món đồ mọi lúc mọi nơi. Ưu đãi lên đến 100K dành tặng khách
          mới và khách hàng thân thiết
        </div>
        <div className="flex gap-4 sm:gap-6">
          <Image
            src="/app-store.svg"
            alt="AppStore"
            width="150"
            height="150"
            className="w-[120px] sm:w-[150px] h-auto"
          />
          <Image
            src="/google-play.svg"
            alt="GooglePlay"
            width="150"
            height="150"
            className="w-[120px] sm:w-[150px] h-auto"
          />
        </div>
      </div>
    </div>
  );
}
