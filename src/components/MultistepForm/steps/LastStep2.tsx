import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { selectLastStepSchema, type LastStep2FormValues } from "../types";

type Props = {
  defaultValues?: Partial<LastStep2FormValues>;
  onNext: (values: LastStep2FormValues) => void;
};

export default function LastStep2({ onNext, defaultValues }: Props) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LastStep2FormValues>({
    resolver: zodResolver(selectLastStepSchema),
    defaultValues: {
      phone: "",
      ...defaultValues,
    },
    mode: "onTouched",
  });
  function formatPhoneDigits(input = "") {
    const digits = input.replace(/\D/g, "").slice(0, 10);
    const part1 = digits.slice(0, 3);
    const part2 = digits.slice(3, 6);
    const part3 = digits.slice(6, 10);
    if (part3) return `(${part1}) ${part2}-${part3}`;
    if (part2) return `(${part1}) ${part2}`;
    if (part1) return `(${part1}`;
    return "";
  }
  function onSubmit(values: LastStep2FormValues) {
    const p = values.phone?.trim();
    onNext({
      phone: p ?? "",
    });
  }
  const inputBase =
    "peer w-full h-14 px-3 pt-2 pb-0  rounded focus:outline-none transition-colors duration-150 placeholder-transparent bg-background-prim border";
  return (
    <div className="w-full flex justify-center items-center bg-white rounded-2xl shadow-md py-6 px-4 relative">
      <div className="w-full max-w-[420px] flex flex-col justify-center items-center gap-4">
        <div className="flex flex-col justify-center items-center gap-2 w-full">
          <p className="text-[16px] font-semibold text-center">
            What is your phone number?
          </p>
          <p className="text-[13px] leading-[20px] text-[rgb(144,144,144)] text-center">A valid phone number is required to issue a formal <br/>  estimate.</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-4 w-[265px]"
        >
          <div className="flex flex-col justify-center items-center gap-4 w-full">
            <div className="w-full relative">
              {/* Controller handles raw stored value in +1XXXXXXXXXX while rendering formatted text */}
              <Controller
                control={control}
                name="phone"
                render={({ field }) => {
                  // field.value is expected to be the stored canonical form (+1XXXXXXXXXX) or empty
                  const rawDigits = (field.value || "")
                    .replace(/\D/g, "")
                    .replace(/^1/, "")
                    .slice(0, 10);
                  const display = rawDigits ? formatPhoneDigits(rawDigits) : "";
                  return (
                    <>
                      <input
                        id="phone"
                        aria-invalid={errors.phone ? "true" : "false"}
                        aria-describedby={
                          errors.phone ? "phone-error" : "phone-help"
                        }
                        className={
                          inputBase +
                          (errors.phone
                            ? " border-red-600 focus:border-red-600"
                            : " border-background-prim focus:border-primary-bg")
                        }
                        placeholder=" "
                        autoComplete="tel"
                        value={display}
                        onChange={(e) => {
                          const digits = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                          // store canonical form with +1 prefix when any digits present, otherwise empty string
                          const stored = digits ? `+1${digits}` : "";
                          field.onChange(stored);
                        }}
                        onBlur={field.onBlur}
                      />
                      <label
                        htmlFor="phone"
                        className={
                          "absolute left-3 top-[18px] flex items-center pointer-events-none transition-all duration-150 ease-in-out text-[14px] text-gray-500 " +
                          "peer-focus:top-2 peer-focus:translate-y-0  peer-focus:items-start peer-focus:text-xs peer-focus:text-gray-700 " +
                          "peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:items-start peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-700"
                        }
                      >
                        Phone
                      </label>
                    </>
                  );
                }}
              />

              {errors.phone && (
                <p
                  role="alert"
                  id="phone-error"
                  className="text-red-600 text-sm mt-1"
                >
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>
          <div className="w-full flex justify-center items-center">
            <button
              type="submit"
              className={`mx-auto px-6 py-3 rounded text-white font-bold bg-secondary`}
            >
              Submit my request
            </button>
          </div>
        </form>
        <div className="w-full pt-4 mt-3 border-t-1 border-t-gray-200">
          <p className="text-[11px] leading-[16px] text-[rgb(139,140,144)]">
            By clicking "Submit my request", I am providing my esignature and
            agree that Nuvision's local partner may call or text me using an
            automatic dialing system or artificial or prerecorded voice, to
            arrange a convenient in-home estimate or for other marketing
            purposes related to home improvement. I understand consent is not
            required as a condition of purchase, and that I may revoke my
            consent at any time. Msg / data rates may apply
          </p>
        </div>
        <div className="absolute -bottom-12">
          <p className="text-[14px] font-semibold text-[rgb(144,144,144)]">
            Safe, Secure and Confidential
          </p>
        </div>
      </div>
    </div>
  );
}
