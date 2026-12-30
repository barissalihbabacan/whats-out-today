"use client";

import { useState } from "react";
import { TextField } from "@/components/sponsor/TextField";
import { Color } from "@/enums/Color";
import { Columns } from "@/enums/Columns";
import { Gap } from "@/enums/Gap";
import { SendState } from "@/enums/SendState";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { sendSponsorRequest } from "@/lib/sendSponsorRequest";
import { sponsorFieldLengths } from "@/lib/sponsorFieldLengths";
import { sponsorTrapField } from "@/lib/sponsorTrapField";

export function SponsorForm() {
  const [state, setState] = useState(SendState.Ready);

  if (state === SendState.Sent) {
    return (
      <p role="status" className={Typography.Second}>
        Thank you. Your message has arrived, and we will answer you by email.
      </p>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setState(SendState.Sending);
        void sendSponsorRequest(new FormData(event.currentTarget)).then(setState);
      }}
      className={`flex flex-col ${Gap.Wide}`}
    >
      <div className={`grid ${Columns.Half} ${Gap.Wide}`}>
        <TextField label="Your name" name="name" maxLength={sponsorFieldLengths.name} autoComplete="name" isRequired />
        <TextField
          label="Email"
          name="email"
          type="email"
          maxLength={sponsorFieldLengths.email}
          autoComplete="email"
          isRequired
        />
        <TextField
          label="Company"
          name="company"
          maxLength={sponsorFieldLengths.company}
          autoComplete="organization"
        />
        <TextField label="Website" name="website" maxLength={sponsorFieldLengths.website} autoComplete="url" />
      </div>
      <TextField
        label="What would you like to advertise, and where?"
        name="message"
        maxLength={sponsorFieldLengths.message}
        isRequired
        isLong
      />
      <input name={sponsorTrapField} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className={`flex flex-wrap items-center ${Gap.Medium}`}>
        <button
          type="submit"
          disabled={state === SendState.Sending}
          className={`${Typography.Control} ${Color.Highlight} ${Spacing.Button}`}
        >
          {state === SendState.Sending ? "Sending" : "Send"}
        </button>
        <p className={`${Typography.Label} ${Color.Faded}`}>
          We use your message only to answer you, and delete it after a year.
        </p>
      </div>
      {state === SendState.Failed && (
        <p role="alert" className={Typography.Control}>
          Your message was not sent. It is still here, so please try again in a while.
        </p>
      )}
    </form>
  );
}
