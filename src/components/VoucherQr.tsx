"use client";

import { QRCodeSVG } from "qrcode.react";


export function VoucherQR({ value }: { value: string }) {
    return (
        <div role="img" aria-label={`QR code for voucher ${value}`} className="bg-white p-3 rounded-lg border-2 border-neutral-dark inline-flex">
            <QRCodeSVG value={value} size={176} level="M" bgColor="#ffffff" fgColor="#212529" />
        </div>
    );
}