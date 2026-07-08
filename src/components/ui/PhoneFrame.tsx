import type { ReactNode } from "react";

type PhoneFrameProps = {
  children: ReactNode;
};

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="phone-frame mx-auto">
      <div className="device-shell relative bg-[#25282b] shadow-phone">
        <div className="device-screen relative aspect-[9/19] overflow-hidden bg-white">
          {children}
        </div>
      </div>
    </div>
  );
}
