import { useForm } from "react-hook-form";
import {
  selectThirdQuestionSchema,
  type SelectStep3FormValues,
} from "../types";
import { zodResolver } from "@hookform/resolvers/zod";

type Props = {
  onNext: (values: SelectStep3FormValues) => void;
};

export default function ThirdStep({ onNext }: Props) {
  const { register, handleSubmit, watch, setValue } =
    useForm<SelectStep3FormValues>({
      resolver: zodResolver(selectThirdQuestionSchema),
      mode: "onTouched",
    });
  const selected = watch("q_3");
  function onSubmit(values: SelectStep3FormValues) {
    const out = { ...values };
    out.q_3 = values.q_3.trim();
    onNext(out);
  }
  const items = [
    { label: "Ground floor", image: "0" },
    { label: "Second floor", image: "2" },
    { label: "Third floor or above", image: "3+" },
    { label: "Basement", image: "-1" },
    { label: "Not sure", image: "?" },
  ];
  return (
    <div className="w-full flex justify-center items-center bg-white rounded-2xl shadow-md py-6 px-4">
      <div className="w-full max-w-[420px] flex flex-col justify-center items-center gap-4">
        <p className="text-[16px] font-semibold text-center ">
          What floor is the bathroom on?
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-4 w-[265px]"
        >
          {/* hidden registered field to keep RHF state */}
          <input type="hidden" {...(register("q_3") as any)} />

          <div className="flex flex-col gap-3">
            {items.map((it) => {
              const isActive = selected === it.label;
              return (
                <button
                  key={it.label}
                  type="button"
                  onClick={() =>
                    setValue("q_3", it.label, {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                  className={`w-full bg-white rounded-lg border-2 py-3 px-6 text-left flex items-center gap-4 ${
                    isActive ? "border-secondary border-2" : "border-gray-200"
                  }`}
                >
                  <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-[18px] font-bold text-secondary rounded-full border-2 border-secondary">
                    <p>{it.image}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-medium">{it.label}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="w-full flex justify-center items-center">
            <button
              type="submit"
              disabled={!selected}
              className={`mx-auto px-6 py-3 rounded text-white font-bold bg-secondary ${
                !selected ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
              }`}
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
