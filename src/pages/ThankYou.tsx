import Header from "../components/Header";

export default function ThankYou() {
  return (
    <section className="w-full relative h-[100dvh] bg-background-prim">
      <Header />
      <div className="w-full flex items-center justify-center h-[calc(100dvh-83px)] px-4 ">
        <div className="w-full bg-white h-auto flex flex-col justify-center items-center gap-8 px-4 pt-[91px] pb-6 relative rounded-[15px] shadow-lg -translate-y-12">
          <div className="size-[105px] rounded-full bg-primary-bg absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center border-2 border-secondary"></div>
          <div className="flex flex-col justify-center items-center gap-3">
            <p className="text-[23px] leading-[32px] font-bold text-center">
              Thank you , your contractor <br /> will call soon!
            </p>
            <p className="text-[14px] leading-[140%] font-medium text-center">
              Please don't miss the call or the contractor won't <br /> be able
              to provide a free estimate!
            </p>
          </div>
          <div className="w-full h-[0.1px] bg-gray-300"></div>
          <div className="flex flex-col justify-center items-center gap-8">
            <div className="flex flex-col justify-center items-center gap-4">
              <div className="flex justify-center items-center gap-3">
                <div className="size-8 rounded-full bg-primary-bg"></div>
                <p className="text-[16px] leading-[24px] font-semibold">
                  No-Obligation Appointment
                </p>
              </div>
              <p className="text-[12px] leading-[16px] font-medium text-center">
                The contractor will start your free estimate by taking <br />
                measurements, examining layout and bringing materials <br /> for
                you to look at.
              </p>
            </div>
            <div className="flex flex-col justify-center items-center gap-4">
              <div className="flex justify-center items-center gap-3">
                <div className="size-8 rounded-full bg-primary-bg"></div>
                <p className="text-[16px] leading-[24px] font-semibold">
                  You’re In Control!
                </p>
              </div>
              <p className="text-[12px] leading-[16px] font-medium text-center">
                There is no obligation at this point, it’s up to you if you want
                to move forward.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
