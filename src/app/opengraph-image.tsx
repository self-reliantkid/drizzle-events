import { discountPct } from "@/lib/config";
import { ImageResponse } from "next/og";

export const alt = `Drizzle Generis Release: get early access and a ${discountPct}% voucher`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";


export default function Image() {
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", backgroundColor: "#f8f9fa", border: "16px solid #212529", padding: "48px", fontFamily: "sans-serif", }}>
                <div style={{
                    display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#212529",
                    opacity: 0.65, marginBottom: 20,
                }}>Early Access</div>

                <div style={{ display: "flex", fontSize: 76, fontWeight: 800, color: "#212529", textAlign: "center", lineHeight: 1.08, marginBottom: 36, }}>Drizzle Generis Release
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#5BC0EB", border: "6px solid #212529", borderRadius: 20, padding: "18px 44px", fontSize: 44, fontWeight: 800, color: "#212529", }}>{discountPct}% OFF VOUCHER</div>
            </div>
        ),
        { ...size }
    );
}