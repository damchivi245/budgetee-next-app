import Logo from "@/components/Logo";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative flex size-full flex-col gap-4 items-center justify-center p-2 md:p-6 ">
      <Logo />
      <div className="bg-foreground px-3 py-1 text-sm rounded-full text-background">
        Demo account: test@gmail.com | 123456789
      </div>
      <div className="">{children}</div>
    </div>
  );
};

export default layout;
