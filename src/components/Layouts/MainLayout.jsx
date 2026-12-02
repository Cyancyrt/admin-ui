import React from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";
function MainLayout(props) {
  const { children } = props;

  return (
    <>
      <div className="flex min-h-screen">
        <aside className="bg-defaultBlack w-28 sm:w-64 shrink-0 text-special-bg2 flex flex-col justify-between px-4 sm:px-7 py-12">
          <div>
            <div className="mb-10 text-center sm:text-left">
              <Logo variant="secondary" />
            </div>

            <div className="flex items-center hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md cursor-pointer">
              <div className="mx-auto sm:mx-0">O</div>
              <div className="ms-3 hidden sm:block">Overview</div>
            </div>

            <div className="flex items-center hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md cursor-pointer">
              <div className="mx-auto sm:mx-0">B</div>
              <div className="ms-3 hidden sm:block">Balances</div>
            </div>

            <div className="flex items-center hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md cursor-pointer">
              <div className="mx-auto sm:mx-0">T</div>
              <div className="ms-3 hidden sm:block">Transactions</div>
            </div>
          </div>

          <div>
            <div className="flex items-center bg-special-bg3 text-white px-4 py-3 rounded-md cursor-pointer">
              <div className="mx-auto sm:mx-0">L</div>
              <div className="ms-3 hidden sm:block">Logout</div>
            </div>

            <div className="border-b my-10 border-special-bg"></div>

            <div className="flex justify-center sm:justify-between items-center">
              <div>Avatar</div>

              <div className="hidden sm:block">
                Username
                <br />
                View Profile
              </div>

              <div className="hidden sm:block">icon</div>
            </div>
          </div>
        </aside>

        <div className="bg-special-mainBg flex flex-1 flex-col min-w-0">
          <header className="border-b border-gray-05 px-6 py-7 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="font-bold text-2xl me-6">Username</div>
              <div className="text-gray-03 hidden sm:block">May 19, 2023</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="me-10">Icon</div>
              <Input backgroundColor="bg-white" border="border-white" />
            </div>
          </header>

          <main className="px-6 py-4 flex-1">{children}</main>
        </div>
      </div>
    </>
  );
}

export default MainLayout;
