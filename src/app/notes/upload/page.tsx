"use client";

import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/ui/kibo-ui/dropzone";
import { Dispatch, SetStateAction, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTrigger,
} from "@/components/ui/stepper";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Zod schema for metadata
const pdfMetaSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  studentClass: z.string().min(1, "Class is required"),
});

type PdfMetaFormValues = z.infer<typeof pdfMetaSchema>;
interface NavigationButtonProps {
  setCurrentStep: Dispatch<SetStateAction<number>>;
  currentStep: number;
  handleNextStep: () => void;
  files: File[];
  pdfMetadata: PdfMetaFormValues;
  onSubmit: (values: PdfMetaFormValues) => void;
}
const steps = [1, 2, 3];

export default function Page() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [pdfMetadata, setPdfMetadata] = useState<PdfMetaFormValues>({
    title: "",
    studentClass: "",
    subject: "",
    description: "",
  });

  const handleNextStep = () => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
      setIsLoading(false);
    }, 1000);
  };

  const onSubmit = (values: PdfMetaFormValues) => {
    console.log("Metadata ready to send:", values);
    // send to backend or attach to PDF upload request
    if (values) {
      setPdfMetadata(values);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-8 text-center mt-2">
      <div className="space-y-2.5">
        <h1 className="text-2xl font-semibold">Upload Your note</h1>
        <p className="text-sm text-muted-foreground">
          Please upload your PDF note and provide the required information.
        </p>
      </div>
      <Stepper value={currentStep} onValueChange={setCurrentStep}>
        {steps.map((step) => (
          <StepperItem
            key={step}
            step={step}
            className="not-last:flex-1"
            loading={isLoading}
          >
            <StepperTrigger asChild>
              <StepperIndicator />
            </StepperTrigger>
            {step < steps.length && <StepperSeparator />}
          </StepperItem>
        ))}
      </Stepper>
      {currentStep === 1 ? (
        <PdfUpload setFiles={setFiles} files={files} />
      ) : currentStep === 2 ? (
        <PdfMetaForm onSubmit={onSubmit} />
      ) : currentStep === 3 ? (
        <Summary pdfMetadata={pdfMetadata} files={files} />
      ) : null}
      <NavigationButton
        currentStep={currentStep}
        pdfMetadata={pdfMetadata}
        handleNextStep={handleNextStep}
        files={files}
        setCurrentStep={setCurrentStep}
        onSubmit={onSubmit}
      />
    </div>
  );
}

function PdfUpload({
  setFiles,
  files,
}: {
  setFiles: Dispatch<SetStateAction<File[]>>;
  files: File[];
}) {
  const handleDrop = (acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  };
  return (
    <Dropzone
      accept={{ "application/pdf": [".pdf"] }}
      maxFiles={1}
      maxSize={1024 * 1024 * 10}
      minSize={1024}
      onDrop={handleDrop}
      onError={console.error}
      src={files}
    >
      <DropzoneEmptyState />
      <DropzoneContent />
    </Dropzone>
  );
}

function PdfMetaForm({
  onSubmit,
}: {
  onSubmit: (values: PdfMetaFormValues) => void;
}) {
  const form = useForm<PdfMetaFormValues>({
    resolver: zodResolver(pdfMetaSchema),
    defaultValues: {
      title: "",
      description: "",
      subject: "",
      studentClass: "",
    },
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 max-w-lg mx-auto p-4"
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="PDF Title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Brief description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-4">
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subject</FormLabel>
                <FormControl>
                  <Select
                    {...field}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Math">Math</SelectItem>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="Biology">Biology</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="studentClass"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Class</FormLabel>
                <FormControl>
                  <Select
                    {...field}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primary">
                        Primary or Equivalent
                      </SelectItem>
                      <SelectItem value="high-school">
                        High School or Equivalent
                      </SelectItem>
                      <SelectItem value="collage">
                        Collage or Equivalent
                      </SelectItem>
                      <SelectItem value="univercity">
                        Univercity or Equivalent
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </form>
    </Form>
  );
}

function Summary({
  files,
  pdfMetadata,
}: {
  files: File[];
  pdfMetadata: PdfMetaFormValues;
}) {
  return (
    <div className="space-y-4 max-w-lg mx-auto">
      <h2 className="text-xl font-semibold">Summary</h2>
      <p>
        <strong>File:</strong> {files[0]?.name}
      </p>
      <p>
        <strong>Title:</strong> {pdfMetadata.title}
      </p>
      <p>
        <strong>Description:</strong> {pdfMetadata.description}
      </p>
      <p>
        <strong>Subject:</strong> {pdfMetadata.subject}
      </p>
      <p>
        <strong>Class:</strong> {pdfMetadata.studentClass}
      </p>
    </div>
  );
}

function NavigationButton({
  currentStep,
  setCurrentStep,
  handleNextStep,
  files,
  pdfMetadata,
  onSubmit,
}: NavigationButtonProps) {
  let isButtonDisabled = false;
  if (
    currentStep > steps.length ||
    (currentStep === 1 && !files.length) ||
    (currentStep === 2 &&
      (!pdfMetadata.title || !pdfMetadata.studentClass || !pdfMetadata.subject))
  ) {
    isButtonDisabled = true;
  }

  function handleSubmit() {}
  return (
    <div className="flex justify-center space-x-4">
      <Button
        variant="outline"
        className="w-32"
        onClick={() => setCurrentStep((prev) => prev - 1)}
        disabled={currentStep === 1}
      >
        Prev step
      </Button>
      {currentStep === 2 ? (
        <Button
          variant="outline"
          className="w-32"
          type="submit"
          onClick={() => onSubmit()}
          disabled={isButtonDisabled}
        >
          Next Step
        </Button>
      ) : (
        <Button
          variant="outline"
          className="w-32"
          onClick={currentStep === 3 ? handleSubmit : handleNextStep}
          disabled={isButtonDisabled}
        >
          {currentStep === 3 ? "Submit" : "Next Step"}
        </Button>
      )}
    </div>
  );
}
