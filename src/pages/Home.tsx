import { useState } from "react";
import MultistepForm from "../components/MultistepForm/MultistepForm";
import ZipStep from "../components/MultistepForm/steps/ZipStep";
import type {
  MultistepCollected,
  ZipStepFormValues,
} from "../components/MultistepForm/types";
import Footer from "../components/Footer";

export default function Home() {
  const [startForm, setStartForm] = useState(false);
  const [_collected, setCollected] = useState<MultistepCollected>({});
  function handleNextZip(values: ZipStepFormValues) {
    setCollected((c) => ({ ...c, zip: values }));
    setStartForm(true);
  }
  return (
    <section className="h-full w-full">
      {startForm ? (
        <MultistepForm />
      ) : (
        <>
          <ZipStep onNext={handleNextZip} />
          <Footer />
        </>
      )}
    </section>
  );
}
