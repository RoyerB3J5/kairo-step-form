import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type {
  LastStep2FormValues,
  LastStepFormValues,
  MultistepCollected,
  SelectStep1FormValues,
  SelectStep2FormValues,
  SelectStep3FormValues,
  SelectStep4FormValues,
  SelectStep5FormValues,
  SelectStep6FormValues,
  SelectStep7FormValues,
} from "./types";
import FirstStep from "./steps/FirstStep";
import Header from "../Header";
import SecondStep from "./steps/SecondStep";
import ThirdStep from "./steps/ThirdStep";
import FourthStep from "./steps/FourthStep";
import FiveStep from "./steps/FiveStep";
import SixStep from "./steps/SixStep";
import SevenStep from "./steps/SevenStep";
import LastStep from "./steps/LastStep";
import LastStep2 from "./steps/LastStep2";

export default function MultistepForm({
  onFinish,
}: {
  onFinish?: (data: MultistepCollected) => void;
}) {
  const [step, setStep] = useState(0);
  const [_collected, setCollected] = useState<MultistepCollected>({});
  const navigate = useNavigate();

  function changeStep(delta: number) {
    // prevent multiple triggers while loading

    // backward moves are immediate
    setStep((s) => s + delta);
  }
  function handleFirstStep(values: SelectStep1FormValues) {
    setCollected((c) => ({ ...c, q_1: values }));
    changeStep(1);
  }

  function handleSecondStep(values: SelectStep2FormValues) {
    setCollected((c) => ({ ...c, q_2: values }));
    changeStep(1);
  }
  function handleThirdStep(values: SelectStep3FormValues) {
    setCollected((c) => ({ ...c, q_3: values }));
    changeStep(1);
  }

  function handleFourthStep(values: SelectStep4FormValues) {
    setCollected((c) => ({ ...c, q_4: values }));
    changeStep(1);
  }
  function handleFiveStep(values: SelectStep5FormValues) {
    setCollected((c) => ({ ...c, q_5: values }));
    changeStep(1);
  }
  function handleSixthStep(values: SelectStep6FormValues) {
    setCollected((c) => ({ ...c, q_6: values }));
    changeStep(1);
  }
  function handleSeventhStep(values: SelectStep7FormValues) {
    setCollected((c) => ({ ...c, q_7: values }));
    changeStep(1);
  }
  function handleLastStep(values: LastStepFormValues) {
    setCollected((c) => ({ ...c, lastStep: values }));
    changeStep(1);
  }
  function handleFinish(values: LastStep2FormValues) {
    // compute final collected object synchronously to avoid stale state
    setCollected((c) => {
      const final = { ...c, lastStep2: values };
      if (onFinish) onFinish(final);
      else console.log("Collected multistep data:", final);
      // navigate after finishing
      navigate("/thank-you");
      return final;
    });
  }
  const steps = [
    <FirstStep key={0} onNext={handleFirstStep} />,
    <SecondStep key={1} onNext={handleSecondStep} />,
    <ThirdStep key={2} onNext={handleThirdStep} />,
    <FourthStep key={3} onNext={handleFourthStep} />,
    <FiveStep key={4} onNext={handleFiveStep} />,
    <SixStep key={5} onNext={handleSixthStep} />,
    <SevenStep key={6} onNext={handleSeventhStep} />,
    <LastStep key={7} onNext={handleLastStep} />,
    <LastStep2 key={8} onNext={handleFinish} />,
  ];
  return (
    <section className="w-full relative h-[100dvh] bg-background-prim">
      <Header />
      <div className="w-full flex justify-center h-[calc(100dvh-83px)]">
        <div className="max-w-[720px] w-full px-4 h-auto flex items-center">
          <div className=" flex flex-col relative overflow-hidden -translate-y-6 ">
            {/* Progress bar */}
            <div className="w-full flex-1 overflow-hidden relative rounded-2xl">
              <div className="w-full absolute top-0 z-10">
                <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                  <div
                    className="bg-primary-bg h-1 rounded-full"
                    style={{
                      width: `${
                        ((step + 1) / Math.max(1, steps.length)) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
              <div
                className="flex transition-transform duration-700 ease-in-out h-full overflow-hidden"
                style={{
                  // move by one slide: each slide is (100 / steps.length)% of the track
                  transform: `translateX(-${(step * 100) / steps.length}%)`,
                  width: `${steps.length * 100}%`,
                }}
              >
                {steps.map((node, idx) => (
                  <div
                    key={idx}
                    className="flex-shrink-0 overflow-auto "
                    style={{ width: `${100 / steps.length}%` }}
                  >
                    {node}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
