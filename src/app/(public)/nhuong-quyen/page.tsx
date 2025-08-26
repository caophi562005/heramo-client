"use client";

import Founder from "@/components/founder";
import Image from "next/image";
import Communication from "@/components/communication";
import Stores from "@/components/stores";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CircleCheck, CircleX } from "lucide-react";
import Number from "@/components/number";
import FounderComment from "@/components/founder-comment";
import Services from "@/components/services";
import FAQ from "@/components/faq";
import Link from "next/link";
import ButtonMessage from "@/components/ui/buttonMessage";

export default function NhuongQuyen() {
  return (
    <main className="relative">
      <div className="bg-[url('/home/bg-1.png')] bg-no-repeat bg-cover min-h-[600px] px-4 sm:min-h-[960px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-40 flex flex-col sm:flex-row justify-center pt-10 sm:pt-15">
          <div className="w-full sm:w-[50%] text-center sm:text-left">
            <div className="text-2xl sm:text-[40px] font-bold">
              Nhượng quyền công nghệ giặt ủi vệ sinh cao cấp 4.0 có vốn đầu tư
              thấp nhất Việt Nam
            </div>
            <div className="text-base sm:text-2xl mt-3">
              Hệ thống cửa hàng nhượng quyền giặt ủi, giặt hấp, giặt sấy, giặt
              giày, vệ sinh cao cấp với 10 chi nhánh tại Hồ Chí Minh. Tiết kiệm
              90% thời gian vận hành. Hoàn vốn trong 12 tháng. Được cố vấn &
              đồng xây dựng bởi chuyên gia nhượng quyền Nguyễn Phi Vân.
            </div>
            <div className="mt-6 sm:mt-10">
              <ButtonMessage className="bg-black text-white px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-full sm:w-[80%]" />
            </div>
          </div>
          <div className="w-full sm:w-[50%] mt-6 sm:mt-0">
            <Image
              src="/nhuong-quyen/phone-banner-desktop.png"
              alt="Banner"
              width="380"
              height="584"
              className="w-full max-w-[380px] h-auto mx-auto"
            />
          </div>
        </div>
      </div>
      <div>
        <Founder />
      </div>
      <div className="mt-12">
        <Communication />
      </div>
      <div>
        <Stores />
      </div>
      <div className="max-w-7xl mx-auto px-4 w-full bg-[url('/nhuong-quyen/bg-desktop.png')] bg-no-repeat bg-cover">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-12">
          <div>
            <Image
              src="/nhuong-quyen/bg-desktop-2.png"
              alt="bg"
              width="540"
              height="348"
              className="w-full max-w-[540px] h-auto"
            />
          </div>
          <div className="text-center sm:text-left">
            <div className="text-2xl sm:text-4xl font-bold mt-2">
              Nhận ngay gói ưu đãi lên đến
            </div>
            <div className="text-2xl sm:text-4xl font-bold mt-2">
              30 TRIỆU ĐỒNG
            </div>
            <div className="text-sm sm:text-lg mt-2">
              Khi ký kết thỏa thuận hợp tác trong tháng 11
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-6 sm:mt-8">
              <div className="bg-white rounded-2xl p-4 sm:p-5 w-full sm:w-[50%] relative">
                <div className="text-xl sm:text-2xl font-bold">Miễn phí</div>
                <div className="text-xl sm:text-2xl font-bold">20 triệu</div>
                <div className="text-sm sm:text-base mt-3 sm:mt-5 h-[60px] sm:h-[70px]">
                  Gói 3 tháng tuyển dụng và đào tạo
                </div>
                <Image
                  src="/nhuong-quyen/hat.png"
                  alt="hat"
                  width="100"
                  height="100"
                  className="absolute top-[-24px] sm:top-[-32px] right-0 w-[80px] sm:w-[100px] h-auto"
                />
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 w-full sm:w-[50%] relative">
                <div className="text-xl sm:text-2xl font-bold">Miễn phí</div>
                <div className="text-xl sm:text-2xl font-bold">20 triệu</div>
                <div className="text-sm sm:text-base mt-3 sm:mt-5 h-[60px] sm:h-[70px]">
                  Gói 3 tháng tuyển dụng và đào tạo
                </div>
                <Image
                  src="/nhuong-quyen/gift.png"
                  alt="gift"
                  width="100"
                  height="100"
                  className="absolute top-[-24px] sm:top-[-32px] right-0 w-[80px] sm:w-[100px] h-auto"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-[90%] sm:w-[50%] mx-auto mt-6 sm:mt-10 text-center text-sm sm:text-base">
          * Chỉ áp dụng gói marketing khai trương cho cửa hàng nhượng quyền tại
          các khu vực: Quận 5, Quận 6, Quận 8, Quận 11, Quận 12, Quận Tân Phú,
          Bình Tân.
        </div>
        <div className="flex justify-center items-center py-8 sm:py-12">
          <ButtonMessage className="bg-black text-white hover:bg-transparent hover:text-black border border-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-[30%]" />
        </div>
      </div>
      <div>
        <div className="text-2xl sm:text-4xl font-bold text-center my-8 sm:my-12">
          Hình ảnh đội ngũ
        </div>
        <div className="flex flex-wrap gap-1 justify-center">
          <Image
            src="/nhuong-quyen/hinh-anh-doi-ngu-4.jpg"
            alt="team"
            width="400"
            height="320"
            className="w-[48%] sm:w-[22%] min-h-[200px] sm:min-h-[320px] h-auto"
          />
          <Image
            src="/nhuong-quyen/hinh-anh-doi-ngu-1.jpg"
            alt="team"
            width="400"
            height="320"
            className="w-[48%] sm:w-[22%] min-h-[200px] sm:min-h-[320px] h-auto"
          />
          <Image
            src="/nhuong-quyen/hinh-anh-doi-ngu-2.jpg"
            alt="team"
            width="400"
            height="320"
            className="w-[48%] sm:w-[22%] min-h-[200px] sm:min-h-[320px] h-auto"
          />
          <Image
            src="/nhuong-quyen/hinh-anh-doi-ngu-3.jpg"
            alt="team"
            width="400"
            height="320"
            className="w-[48%] sm:w-[22%] min-h-[200px] sm:min-h-[320px] h-auto"
          />
        </div>
      </div>
      <div className="pt-12 sm:pt-24">
        <div className="text-2xl sm:text-4xl font-bold text-center mb-8 sm:mb-12">
          Vì sao nên lựa chọn mô hình nhượng quyền của HERAMO?
        </div>
        <div className="bg-[url('/nhuong-quyen/why-1.jpg')] bg-no-repeat bg-cover min-h-[500px] flex flex-col justify-end items-center">
          <div className="w-[90%] sm:min-w-[600px] lg:min-w-[1031px] bg-white rounded-xl p-6 sm:p-10 flex flex-col justify-center gap-4 sm:gap-5">
            <div className="flex items-center gap-4 sm:gap-5">
              <Image
                src="/nhuong-quyen/target_black.svg"
                alt="target"
                width="60"
                height="60"
                className="w-[40px] sm:w-[60px] h-auto"
              />
              <div className="text-lg sm:text-2xl font-medium">
                Vận hành tinh gọn - chỉ cần 10% thời gian so với các mô hình
                khác
              </div>
            </div>
            <ul className="list-disc ml-4 space-y-2 text-sm sm:text-base">
              <li>Chỉ tập trung bán hàng, không cần vận hành tiệm giặt ủi.</li>
              <li>
                Tất cả giao dịch, quá trình xử lý được thao tác trên app. Dễ
                dàng quản trị từ xa, theo dõi báo cáo kết quả kinh doanh mọi lúc
                mọi nơi
              </li>
              <li>Vận hành đơn giản chỉ cần 1 nhân viên tư vấn / ca</li>
            </ul>
          </div>
          <div className="w-full flex justify-center items-center py-8 sm:py-12">
            <ButtonMessage className="bg-main text-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-[30%]" />
          </div>
        </div>
      </div>
      <div className="bg-[url('/nhuong-quyen/why-2.jpg')] bg-no-repeat bg-cover min-h-[500px] flex flex-col justify-end items-center">
        <div className="w-[90%] sm:min-w-[600px] lg:min-w-[1031px] bg-white rounded-xl p-6 sm:p-10 flex flex-col justify-center gap-4 sm:gap-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <Image
              src="/nhuong-quyen/config.svg"
              alt="target"
              width="60"
              height="60"
              className="w-[40px] sm:w-[60px] h-auto"
            />
            <div className="text-lg sm:text-2xl font-medium">
              Hệ thống công nghệ độc quyền, quy trình hỗ trợ bài bản
            </div>
          </div>
          <ul className="list-disc ml-4 space-y-2 text-sm sm:text-base">
            <li>Công nghệ chuyên biệt giúp tăng hiệu quả, giảm rủi ro.</li>
            <li>
              Nền tảng hỗ trợ do chuyên gia nhượng quyền hàng đầu xây dựng
            </li>
            <li>Đội ngũ hỗ trợ trẻ, chuyên nghiệp, phản ứng nhanh</li>
          </ul>
        </div>
        <div className="w-full flex justify-center items-center py-8 sm:py-12">
          <ButtonMessage className="bg-main text-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-[30%]" />
        </div>
      </div>
      <div className="bg-[url('/nhuong-quyen/why-3.jpg')] bg-no-repeat bg-cover min-h-[500px] flex flex-col justify-end items-center">
        <div className="w-[90%] sm:min-w-[600px] lg:min-w-[1031px] bg-white rounded-xl p-6 sm:p-10 flex flex-col justify-center gap-4 sm:gap-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <Image
              src="/nhuong-quyen/money.svg"
              alt="target"
              width="60"
              height="60"
              className="w-[40px] sm:w-[60px] h-auto"
            />
            <div className="text-lg sm:text-2xl font-medium">
              Mô hình nhượng quyền công nghệ có vốn đầu tư thấp nhất Việt Nam
            </div>
          </div>
          <ul className="list-disc ml-4 space-y-2 text-sm sm:text-base">
            <li>
              Đầu tư nhượng quyền chỉ từ 100 triệu. Hoàn vốn trong 12 tháng
            </li>
            <li>
              Không cần đầu tư máy móc, có ngay 6 dịch vụ giặt ủi, vệ sinh cao
              cấp
            </li>
            <li>
              Doanh thu trung bình gấp 4 lần các cửa hàng giặt ủi truyền thống
            </li>
          </ul>
        </div>
        <div className="w-full flex justify-center items-center py-8 sm:py-12">
          <ButtonMessage className="bg-main text-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-[30%]" />
        </div>
      </div>
      <div className="bg-[url('/nhuong-quyen/why-4.jpg')] bg-no-repeat bg-cover min-h-[500px] flex flex-col justify-end items-center">
        <div className="w-[90%] sm:min-w-[600px] lg:min-w-[1031px] bg-white rounded-xl p-4 sm:p-5 flex items-center gap-4 sm:gap-5 mt-10 sm:mt-20">
          <Image
            src="/nhuong-quyen/eye.svg"
            alt="target"
            width="60"
            height="60"
            className="w-[40px] sm:w-[60px] h-auto"
          />
          <div className="text-lg sm:text-2xl font-medium">
            So sánh với mô hình nhượng quyền khác
          </div>
        </div>
        <Table className="mt-10 sm:mt-20 font-bold text-sm sm:text-lg max-w-[90%] sm:max-w-[1031px] bg-white rounded-xl mx-auto [&_td,&_th]:whitespace-normal">
          <TableHeader className="text-xs sm:text-base">
            <TableRow>
              <TableHead className="w-[45%] text-left sm:text-center"></TableHead>
              <TableHead className="w-[25%] text-center">
                Giặt ủi, vệ sinh cao cấp 4.0 Heramo
              </TableHead>
              <TableHead className="w-[10%] text-center">
                Kinh doanh ăn uống
              </TableHead>
              <TableHead className="w-[10%] text-center">
                Cửa hàng tiện lợi
              </TableHead>
              <TableHead className="w-[10%] text-center">
                Spa & làm đẹp
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="text-xs sm:text-base">
                Mô hình kinh doanh bền vững - nhu cầu không bao giờ cạn kiệt
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="text-xs sm:text-base">
                Vận hành tinh gọn - không cần nhiều nhân lực, dễ vận hành từ xa
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="text-xs sm:text-base">
                Hệ thống công nghệ theo dõi đơn hàng mọi lúc mọi nơi, giảm thiểu
                rủi ro vận hành
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="text-xs sm:text-base">
                Đầu tư ban đầu thấp, tỷ suất sinh lời cao
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="text-xs sm:text-base">
                Không lo tồn kho, không sợ kho bãi, hư hỏng, hao phí
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleX className="text-red-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
              <TableCell>
                <CircleCheck className="text-green-500 mx-auto w-5 sm:w-6 h-auto" />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div className="w-full flex justify-center items-center py-8 sm:py-12">
          <ButtonMessage className="bg-main text-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-[30%]" />
        </div>
      </div>
      <div className="py-12 sm:py-24">
        <div className="text-2xl sm:text-4xl font-bold text-center">
          Mô hình nhượng quyền
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12 mt-6 sm:mt-10">
          <div className="w-[90%] sm:w-[30%] border border-gray-200 rounded-4xl p-4 sm:p-5 flex flex-col gap-4 sm:gap-5 justify-center items-center">
            <Image
              src="/nhuong-quyen/image_1.jpg"
              alt="tc1"
              width="400"
              height="300"
              className="w-full h-auto"
            />
            <div className="text-base sm:text-lg font-bold">
              Cửa hàng tiêu chuẩn
            </div>
            <div className="text-sm sm:text-base text-center">
              <div>
                Diện tích tối thiểu từ 15 - 20m2. Mặt tiền tối thiểu 3.5m.
              </div>
              <div>Nhân viên vận hành: 1 người / ca làm việc</div>
              <div>
                Cửa hàng được đặt tại các con đường chính đông đúc; shophouse ở
                các khu căn hộ trung - cao cấp hoặc trung tâm thương mại
              </div>
            </div>
          </div>
          <div className="w-[90%] sm:w-[30%] border border-gray-200 rounded-4xl p-4 sm:p-5 flex flex-col gap-4 sm:gap-5 justify-center items-center">
            <Image
              src="/nhuong-quyen/image_1.jpg"
              alt="tc1"
              width="400"
              height="300"
              className="w-full h-auto"
            />
            <div className="text-base sm:text-lg font-bold">
              Cửa hàng tiêu chuẩn
            </div>
            <div className="text-sm sm:text-base text-center">
              <div>
                Diện tích tối thiểu từ 15 - 20m2. Mặt tiền tối thiểu 3.5m.
              </div>
              <div>Nhân viên vận hành: 1 người / ca làm việc</div>
              <div>
                Cửa hàng được đặt tại các con đường chính đông đúc; shophouse ở
                các khu căn hộ trung - cao cấp hoặc trung tâm thương mại
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-center items-center pt-8 sm:pt-12">
          <ButtonMessage className="bg-main text-black px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-[30%]" />
        </div>
      </div>
      <div className="flex flex-col lg:grid lg:grid-cols-2 max-w-7xl mx-auto px-4">
        <div className="lg:col-span-1 lg:col-start-1">
          <FounderComment />
        </div>
        <div className="lg:col-span-1 lg:col-start-2 mt-6 lg:mt-0">
          <Image
            src="/nhuong-quyen/double-phone.png"
            alt="phone"
            width="568"
            height="639"
            className="w-full max-w-[400px] sm:max-w-[568px] h-auto mx-auto"
          />
        </div>
      </div>
      <div className="pt-12 sm:pt-20">
        <Services />
      </div>
      <div>
        <FAQ />
      </div>
      <div className="bg-main">
        <div className="flex flex-col sm:grid sm:grid-cols-2">
          <div className="flex flex-col justify-center items-center sm:items-end py-8 sm:py-0">
            <div className="text-xl sm:text-[26px] font-bold mb-6 sm:mb-10 text-center w-[90%] sm:w-[60%]">
              Tiết kiệm 90% thời gian vận hành với lợi nhuận hàng năm đến 200
              triệu
            </div>
            <Link
              target="_blank"
              href="https://docs.google.com/forms/d/1Sjlp5MS6UEFGYifjnZJJ0qsUPSsiSwgke3xtUxMgB-c"
            >
              <div className="flex justify-center items-center">
                <ButtonMessage className="bg-black text-white px-6 sm:px-9 py-2 sm:py-3 rounded-4xl font-bold cursor-pointer w-[80%] sm:w-auto" />
              </div>
            </Link>
          </div>
          <div className="flex justify-center items-center">
            <Image
              src="/nhuong-quyen/girl-bg-3.png"
              alt="job"
              width="262"
              height="250"
              className="w-full max-w-[262px] h-auto"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
