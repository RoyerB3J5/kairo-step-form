import z from "zod";

export const zipStepSchema = z.object({
  postalCode: z
    .preprocess(
      (val) => {
        if (typeof val === "string") {
          const s = val.trim();
          return s === "" ? undefined : s;
        }
        return val;
      },
      z
        .string()
        .min(1, "Please enter a valid ZIP code")
        .regex(/^\d{5}(-\d{4})?$/, "Please enter a valid ZIP code")
    )
    .optional(),
});
export const selectFirstQuestionSchema = z.object({
  q_1: z.string().min(1, "Please choose an option or enter details"),
});
export const selectSecondQuestionSchema = z.object({
  q_2: z.string().min(1, "Please choose an option or enter details"),
});
export const selectThirdQuestionSchema = z.object({
  q_3: z.string().min(1, "Please choose an option or enter details"),
});
export const selectFourQuestionSchema = z.object({
  q_4: z.string().min(1, "Please choose an option or enter details"),
});
export const selectFiveQuestionSchema = z.object({
  q_5: z.string().min(1, "Please choose an option or enter details"),
});
export const selectSixthQuestionSchema = z.object({
  q_6: z.string().min(1, "Please choose an option or enter details"),
});
export const selectSeventhQuestionSchema = z.object({
  q_7: z.string().min(1, "Please choose an option or enter details"),
});
export const selectEighthQuestionSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
});
export const selectLastStepSchema = z.object({
  phone: z.string().regex(/^\+1\d{10}$/, "Please enter a valid phone number"),
});
  

export type ZipStepFormValues = z.infer<typeof zipStepSchema>;
export type ZipStepFormInput = z.input<typeof zipStepSchema>;
export type SelectStep1FormValues = z.infer<typeof selectFirstQuestionSchema>;
export type SelectStep2FormValues = z.infer<typeof selectSecondQuestionSchema>;
export type SelectStep3FormValues = z.infer<typeof selectThirdQuestionSchema>;
export type SelectStep4FormValues = z.infer<typeof selectFourQuestionSchema>;
export type SelectStep5FormValues = z.infer<typeof selectFiveQuestionSchema>;
export type SelectStep6FormValues = z.infer<typeof selectSixthQuestionSchema>;
export type SelectStep7FormValues = z.infer<typeof selectSeventhQuestionSchema>;
export type LastStepFormValues = z.infer<typeof selectEighthQuestionSchema>;
export type LastStep2FormValues = z.infer<typeof selectLastStepSchema>;

export type MultistepCollected = {
  zip?: ZipStepFormValues;
  firstQuestion?: SelectStep1FormValues;
  secondQuestion?: SelectStep2FormValues;
  thirdQuestion?: SelectStep3FormValues;
  fourthQuestion?: SelectStep4FormValues;
  fifthQuestion?: SelectStep5FormValues;
  sixthQuestion?: SelectStep6FormValues;
  seventhQuestion?: SelectStep7FormValues;
  lastStep?: LastStepFormValues;
  lastStep2?: LastStep2FormValues;  
};
