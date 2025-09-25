import { useForm } from "react-hook-form";
import {
  zipStepSchema,
  type ZipStepFormValues,
  type ZipStepFormInput,
} from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import Logo from "../../icon/Logo";
import Home1 from "../../../sections/Home1";
import Home2 from "../../../sections/Home2";

type Props = {
  defaultValues?: Partial<ZipStepFormValues>;
  onNext: (values: ZipStepFormValues) => void;
};

export default function ZipStep({ defaultValues, onNext }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ZipStepFormInput>({
    resolver: zodResolver(zipStepSchema),
    mode: "onTouched",
    defaultValues: { postalCode: "", ...defaultValues },
  });
  function onSubmit(values: ZipStepFormInput) {
    // parse to the output type so consumer gets validated shape
    const parsed = zipStepSchema.parse(values);
    onNext(parsed);
  }
  function handleEmptySubmit() {
    // call onNext with empty postalCode to represent optional empty submission
    onNext({ postalCode: "" });
  }
  return (
    <section className=" flex flex-col justify-center items-center ">
      <div className=" text-primary-light h-auto p-4 flex w-full justify-center items-center flex-col gap-6 bg-background-prim">
        <div className="w-full justify-start items-center">
          <Logo className="w-[220px] h-auto sm:w-[250px] sm:h-[42px]" />
        </div>
        <h1 className="text-[28px] leading-[120%] font-bold text-center">
          Impactful designs that will take your brand to the next level
        </h1>
        <div className="overflow-hidden w-full h-auto max-h-[350px] md:max-h-none mask-b-from-80% flex justify-center md:max-w-[20%]">
          <img
            src="/crop.png"
            alt="First image Kairo Signs"
            width={1085}
            height={1957}
            style={{
              display: "block",
              width: "80%",
              height: "100%",
              objectFit: "cover",
            }}
            loading="lazy"
            decoding="async"
          />
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex justify-center items-center flex-col gap-2 w-full max-w-[600px]"
        >
          <p className="text-[16px] font-bold leading-[24px] text-primary-light">
            What's your ZIP Code?
          </p>
          <div className="flex justify-center items-center gap-2 w-full">
            <input
              {...register("postalCode")}
              name="postalCode"
              placeholder="ZIP Code"
              className={`flex-1 min-w-0 py-4 text-[16px] font-normal text-primary-dark bg-white rounded focus:outline-none pl-4  ${
                errors.postalCode
                  ? "border-red-500 focus:border-red-700"
                  : "border-gray-300"
              }`}
              aria-invalid={errors.postalCode ? "true" : "false"}
              aria-describedby={errors.postalCode ? "zip-error" : undefined}
            />
            <button
              className="px-5 py-4 bg-secondary text-white text-[16px] font-bold leading-[24px] rounded whitespace-nowrap flex-shrink-0"
              type="submit"
            >
              Get Estimate
            </button>
          </div>
          {errors.postalCode && (
            <p
              id="zip-error"
              role="alert"
              className="text-red-600 text-sm mt-2"
            >
              {errors.postalCode.message}
            </p>
          )}
          <p className="self-start">Free, no-obligation estimates</p>
        </form>
      </div>
      <Home1 onSubmit={handleEmptySubmit} />
      <Home2 onSubmit={handleEmptySubmit} />
    </section>
  );
}
