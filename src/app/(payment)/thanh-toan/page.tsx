"use client";

import paymentApiRequests from "@/apiRequests/payment";
import { PaymentType } from "@/schemaValidations/payment.schema";
import { Button, Result, Spin } from "antd";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function ThanhToan() {
  const [paymentData, setPaymentData] = useState<PaymentType | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      const orderId = params.get("orderId");
      if (orderId) {
        try {
          setLoading(true);
          const result = await paymentApiRequests.get(parseInt(orderId));
          setPaymentData(result.payload);
        } catch (error) {
          console.error("Error fetching payment data:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchData();

    const intervalId = setInterval(() => {
      console.log("check");
      fetchData();
    }, 5000);

    return () => clearInterval(intervalId);
  }, [params]);

  if (loading && !paymentData) {
    return (
      <div className="min-h-screen flex justify-center items-center flex-col">
        <Spin size="large" />
        <p className="mt-4 text-sm sm:text-base">
          Đang tải thông tin thanh toán...
        </p>
      </div>
    );
  }

  if (!paymentData) {
    return (
      <div className="min-h-screen flex justify-center items-center flex-col">
        <Result
          status="error"
          title="Không thể tải thông tin thanh toán"
          subTitle="Vui lòng thử lại sau hoặc liên hệ hỗ trợ"
          extra={[
            <Button type="primary" key="home">
              <Link href="/">Về trang chủ</Link>
            </Button>,
          ]}
        />
      </div>
    );
  }

  const {
    orderId,
    totalAmount,
    accountHolder,
    bankName,
    accountNumber,
    transferContent,
    paymentStatus,
    qrCode,
  } = paymentData;

  return (
    <>
      {paymentStatus !== "PAID" ? (
        <div className="max-w-[90%] sm:max-w-md md:max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden p-3 sm:p-4">
          <div className="text-center mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800">
              Chi tiết thanh toán
            </h2>
          </div>

          <div className="flex flex-col items-center mb-4">
            {qrCode && (
              <div className="mb-4">
                <Image
                  src={qrCode}
                  alt="QR Code thanh toán"
                  width={200}
                  height={200}
                  className="w-full max-w-[200px] sm:max-w-[300px] h-auto mx-auto"
                />
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 pt-3 sm:pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-center sm:text-left">
              <div className="text-gray-600 text-sm sm:text-base">
                Mã đơn hàng:
              </div>
              <div className="font-medium text-sm sm:text-base">{orderId}</div>

              <div className="text-gray-600 text-sm sm:text-base">Số tiền:</div>
              <div className="font-medium text-sm sm:text-base">
                {new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(totalAmount)}
              </div>

              <div className="text-gray-600 text-sm sm:text-base">
                Chủ tài khoản:
              </div>
              <div className="font-medium text-sm sm:text-base">
                {accountHolder}
              </div>

              <div className="text-gray-600 text-sm sm:text-base">
                Ngân hàng:
              </div>
              <div className="font-medium text-sm sm:text-base">{bankName}</div>

              <div className="text-gray-600 text-sm sm:text-base">
                Số tài khoản:
              </div>
              <div className="font-medium text-sm sm:text-base">
                {accountNumber}
              </div>

              <div className="text-gray-600 text-sm sm:text-base">
                Nội dung chuyển khoản:
              </div>
              <div className="font-medium text-sm sm:text-base">
                {transferContent}
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs sm:text-sm text-gray-600">
              Vui lòng quét mã QR hoặc chuyển khoản theo thông tin trên để hoàn
              tất thanh toán
            </p>
            <p className="text-xs text-gray-500 mt-2">
              (Trang sẽ tự động cập nhật khi thanh toán hoàn tất)
            </p>
          </div>
        </div>
      ) : (
        <Result
          status="success"
          className="min-h-screen flex justify-center items-center flex-col"
          title={
            <span className="text-lg sm:text-xl">
              Đơn hàng của bạn đã được thanh toán thành công
            </span>
          }
          subTitle={
            <span className="text-sm sm:text-base">
              Cảm ơn bạn đã tin tưởng sử dụng dịch vụ của chúng tôi
            </span>
          }
          extra={[
            <Button type="primary" key="console">
              <Link href="/">Về trang chủ</Link>
            </Button>,
          ]}
        />
      )}
    </>
  );
}

export default function page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ThanhToan />
    </Suspense>
  );
}
