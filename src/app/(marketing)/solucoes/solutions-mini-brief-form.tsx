"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { submitSolutionsBriefAction } from "@/app/(marketing)/contato/actions";
import { Button } from "@/components/ui/button";
import { contact } from "@/content/contact";
import { solutionsIndex } from "@/content/solutions-index";
import { idleContactActionState } from "@/lib/contact-action-state";
import {
  contactAttemptField,
  contactFieldErrorMessages,
  contactFieldLimits,
  contactHoneypotField,
  contactStartedAtField,
  createContactAttemptId,
  type ContactField,
} from "@/lib/contact-fields";
import { cn } from "@/lib/utils";

const lineFieldClassName = [
  "border-foreground text-foreground caret-foreground",
  "bg-foreground/[0.06] hover:bg-foreground/[0.08] focus-visible:bg-foreground/[0.10]",
  "min-h-touch w-full rounded-none border-0 border-b px-2 py-2",
  "text-body placeholder:text-foreground/80",
  "focus-visible:border-foreground",
].join(" ");

const briefCopy = solutionsIndex.close.next;

type BriefValues = {
  name: string;
  email: string;
  message: string;
};

const emptyValues: BriefValues = {
  name: "",
  email: "",
  message: "",
};

function fieldId(field: "name" | "email" | "message") {
  return `fechamento-campo-${field}`;
}

function fieldErrorId(field: "name" | "email" | "message") {
  return `fechamento-erro-${field}`;
}

export function SolutionsMiniBriefForm({ labelledBy }: { labelledBy: string }) {
  const [state, formAction, pending] = useActionState(
    submitSolutionsBriefAction,
    idleContactActionState,
  );
  const [values, setValues] = useState<BriefValues>(emptyValues);
  const [startedAt, setStartedAt] = useState("");
  const [attemptId, setAttemptId] = useState("");
  const [appliedSuccessId, setAppliedSuccessId] = useState<string | null>(null);
  const submitLockRef = useRef(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const fieldErrors = state.status === "validation" ? state.fieldErrors : {};
  const validationEntries = (["name", "email", "message"] as const).flatMap(
    (field) => {
      const messages = fieldErrors[field];
      return messages && messages.length > 0
        ? [[field, messages] as const]
        : [];
    },
  );

  if (state.status === "success" && appliedSuccessId !== state.submissionId) {
    setAppliedSuccessId(state.submissionId);
    setValues(emptyValues);
    setAttemptId(state.nextAttemptId);
  }

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- tokens só no cliente, para a rota continuar estática */
    setStartedAt(String(Date.now()));
    setAttemptId(createContactAttemptId());
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!pending) {
      submitLockRef.current = false;
    }
  }, [pending]);

  useEffect(() => {
    if (state.status === "validation") {
      errorSummaryRef.current?.focus();
      return;
    }

    if (state.status === "unavailable" || state.status === "blocked") {
      statusRef.current?.focus();
    }
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending || submitLockRef.current) {
      event.preventDefault();
      return;
    }

    submitLockRef.current = true;
    const formData = new FormData(event.currentTarget);
    const read = (field: keyof BriefValues) => {
      const value = formData.get(field);
      return typeof value === "string" ? value : "";
    };

    setValues({
      name: read("name"),
      email: read("email"),
      message: read("message"),
    });
  }

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      aria-labelledby={labelledBy}
      className="@container mt-6 flex flex-col gap-5"
    >
      {state.status === "validation" ? (
        <div
          ref={errorSummaryRef}
          id="fechamento-form-erros"
          tabIndex={-1}
          role="alert"
          className="border-error flex flex-col gap-2 border-l-2 py-1 pl-4"
        >
          <p className="text-body font-semibold">
            {contact.form.errorSummaryTitle}
          </p>
          {state.formError ? (
            <p className="text-body text-error">{state.formError}</p>
          ) : null}
          {validationEntries.length > 0 ? (
            <ul className="text-body flex flex-col gap-2">
              {validationEntries.map(([field, messages]) => (
                <li key={field}>
                  <a
                    href={`#${fieldId(field)}`}
                    className="text-error min-h-touch inline-flex items-center underline underline-offset-4"
                  >
                    {messages[0]}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {state.status === "unavailable" || state.status === "blocked" ? (
        <div
          ref={statusRef}
          id="fechamento-form-status"
          tabIndex={-1}
          role="alert"
          className="border-error flex flex-col gap-2 border-l-2 py-1 pl-4"
        >
          <p className="text-body font-semibold">{briefCopy.errorText}</p>
        </div>
      ) : null}

      {state.status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          data-brief-success=""
          className="border-border flex flex-col gap-2 border-l-2 py-1 pl-4"
        >
          <p className="text-body font-semibold">{briefCopy.successTitle}</p>
          <p className="text-body text-muted-foreground">
            {briefCopy.successText}
          </p>
        </div>
      ) : null}

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="fechamento-company-website">Site da empresa</label>
        <input
          id="fechamento-company-website"
          name={contactHoneypotField}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      <input type="hidden" name={contactStartedAtField} value={startedAt} />
      <input type="hidden" name={contactAttemptField} value={attemptId} />

      <div className="grid gap-x-8 gap-y-5 @min-[26rem]:grid-cols-2">
        <BriefTextField
          field="name"
          type="text"
          autoComplete="name"
          label={briefCopy.fields.name.label}
          placeholder={briefCopy.fields.name.placeholder}
          minLength={contactFieldLimits.name.min}
          maxLength={contactFieldLimits.name.max}
          value={values.name}
          errors={fieldErrors.name}
          onValueChange={(value) =>
            setValues((current) => ({ ...current, name: value }))
          }
        />
        <BriefTextField
          field="email"
          type="email"
          autoComplete="email"
          label={briefCopy.fields.email.label}
          placeholder={briefCopy.fields.email.placeholder}
          minLength={contactFieldLimits.email.min}
          maxLength={contactFieldLimits.email.max}
          value={values.email}
          errors={fieldErrors.email}
          onValueChange={(value) =>
            setValues((current) => ({ ...current, email: value }))
          }
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor={fieldId("message")}
          className="text-label font-semibold"
        >
          {briefCopy.fields.message.label}
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          required
          rows={3}
          minLength={contactFieldLimits.message.min}
          maxLength={contactFieldLimits.message.max}
          placeholder={briefCopy.fields.message.placeholder}
          autoComplete="off"
          value={values.message}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              message: event.target.value,
            }))
          }
          aria-invalid={
            fieldErrors.message && fieldErrors.message.length > 0
              ? true
              : undefined
          }
          aria-describedby={
            fieldErrors.message && fieldErrors.message.length > 0
              ? fieldErrorId("message")
              : undefined
          }
          className={cn(lineFieldClassName, "resize-y")}
        />
        {fieldErrors.message && fieldErrors.message.length > 0 ? (
          <p id={fieldErrorId("message")} className="text-small text-error">
            {fieldErrors.message[0]}
          </p>
        ) : null}
      </div>

      <p className="sr-only" aria-live="polite">
        {pending ? briefCopy.pendingLabel : ""}
      </p>
      <Button
        type="submit"
        size="lg"
        className={cn(
          "@max-[21.99rem]:w-full @min-[22rem]:self-start",
          pending && "cursor-progress",
        )}
        aria-disabled={pending || undefined}
        aria-busy={pending || undefined}
        onClick={(event) => {
          if (!pending && !submitLockRef.current) {
            return;
          }
          event.preventDefault();
        }}
      >
        {pending ? briefCopy.pendingLabel : briefCopy.submitLabel}
      </Button>
    </form>
  );
}

function BriefTextField({
  field,
  type,
  autoComplete,
  label,
  placeholder,
  minLength,
  maxLength,
  value,
  errors,
  onValueChange,
}: {
  field: "name" | "email";
  type: "text" | "email";
  autoComplete: string;
  label: string;
  placeholder: string;
  minLength: number;
  maxLength: number;
  value: string;
  errors: string[] | undefined;
  onValueChange: (value: string) => void;
}) {
  const invalid = errors !== undefined && errors.length > 0;

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={fieldId(field)} className="text-label font-semibold">
        {label}
      </label>
      <input
        id={fieldId(field)}
        name={field}
        type={type}
        autoComplete={autoComplete}
        required
        minLength={minLength}
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? fieldErrorId(field) : undefined}
        className={lineFieldClassName}
      />
      {invalid ? (
        <p id={fieldErrorId(field)} className="text-small text-error">
          {errors[0] ?? contactFieldErrorMessages[field as ContactField]}
        </p>
      ) : null}
    </div>
  );
}
