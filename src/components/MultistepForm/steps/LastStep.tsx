import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { selectEighthQuestionSchema, type LastStepFormValues } from "../types";

type Props = {
  defaultValues?: Partial<LastStepFormValues>;
  onNext: (values: LastStepFormValues) => void;
};

export default function LastStep({ onNext, defaultValues }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LastStepFormValues>({
    resolver: zodResolver(selectEighthQuestionSchema),
    defaultValues: {
      name: "",
      email: "",
      ...defaultValues,
    },
    mode: "onTouched",
  });
  function onSubmit(values: LastStepFormValues) {
    const n = values.name?.trim();
    const e = values.email?.trim();
    onNext({
      name: n ?? "",
      email: e ?? "",
    });
  }
  const inputBase =
    "peer w-full h-14 px-3 pt-2 pb-0  rounded focus:outline-none transition-colors duration-150 placeholder-transparent bg-background-prim border";
  return (
    <div className="w-full flex justify-center items-center bg-white rounded-2xl shadow-md py-6 px-4 relative">
      <div className="w-full max-w-[420px] flex flex-col justify-center items-center gap-4">
        <p className="text-[16px] font-semibold text-center">
          Who should I prepare this estimate for?
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-4 w-[265px]"
        >
          <div className="flex flex-col justify-center items-center gap-4 w-full">
            <div className="w-full relative">
              <input
                id="name"
                {...register("name")}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "name-error" : "name-help"}
                className={
                  inputBase +
                  (errors.name
                    ? " border-red-600 focus:border-red-600"
                    : " border-background-prim focus:border-primary-bg")
                }
                placeholder=" " /* important: single space so placeholder-shown works */
                autoComplete="street-address"
              />
              <label
                htmlFor="name"
                className={
                  "absolute left-3 top-[18px] flex items-center pointer-events-none transition-all duration-150 ease-in-out text-[14px] text-gray-500 " +
                  "peer-focus:top-2 peer-focus:translate-y-0  peer-focus:items-start peer-focus:text-xs peer-focus:text-gray-700 " +
                  "peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:items-start peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-700"
                }
              >
                Full name
              </label>

              {errors.name && (
                <p
                  role="alert"
                  id="name-error"
                  className="text-red-600 text-sm mt-1"
                >
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="w-full relative">
              <input
                id="email"
                {...register("email")}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : "email-help"}
                className={
                  inputBase +
                  (errors.email
                    ? " border-red-600 focus:border-red-600"
                    : " border-background-prim focus:border-primary-bg")
                }
                placeholder=" "
                autoComplete="address-level2"
              />
              <label
                htmlFor="email"
                className={
                  "absolute left-3 top-[18px] flex items-center pointer-events-none transition-all duration-150 ease-in-out text-[14px] text-gray-500 " +
                  "peer-focus:top-2 peer-focus:translate-y-0  peer-focus:items-start peer-focus:text-xs peer-focus:text-gray-700 " +
                  "peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:items-start peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-700"
                }
              >
                Email address
              </label>
              {errors.email && (
                <p
                  role="alert"
                  id="email-error"
                  className="text-red-600 text-sm mt-1"
                >
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>
          <div className="w-full flex justify-center items-center">
            <button
              type="submit"
              className={`mx-auto px-6 py-3 rounded text-white font-bold bg-secondary`}
            >
              Next
            </button>
          </div>
        </form>
        <div className="absolute -bottom-12">
          <p className="text-[14px] font-semibold text-[rgb(144,144,144)]">
            Safe, Secure and Confidential
          </p>
        </div>
      </div>
    </div>
  );
}
