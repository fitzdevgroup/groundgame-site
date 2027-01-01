import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { notFound } from 'next/navigation';
import { categories, getCategoryBySlug } from '@/data/support';

export function generateStaticParams() {
  return categories.flatMap((c) =>
    c.articles.map((a) => ({ category: c.slug, slug: a.slug }))
  );
}

function Steps({ children }: { children: ReactNode }) {
  return <ol className="mt-6 space-y-6 list-none pl-0">{children}</ol>;
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex-shrink-0 w-6 h-6 bg-paper-2 rounded-full text-[13px] font-semibold text-text-2 flex items-center justify-center mt-[3px]">
        {n}
      </span>
      <div>
        <p className="font-medium text-text mb-1 leading-[1.4]">{title}</p>
        <p className="text-[15px] text-text-2 leading-[1.7]">{children}</p>
      </div>
    </li>
  );
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <div className="bg-paper-2 rounded-lg p-4 mt-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-text-3 mb-1">Tip</p>
      <p className="text-[15px] text-text-2 leading-[1.65]">{children}</p>
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <div className="bg-paper-2 rounded-lg p-4 mt-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-text-3 mb-1">Note</p>
      <p className="text-[15px] text-text-2 leading-[1.65]">{children}</p>
    </div>
  );
}

function Intro({ children }: { children: ReactNode }) {
  return (
    <p className="text-[16px] text-text-2 leading-[1.7] mb-6">{children}</p>
  );
}

const CONTENT: Record<string, Record<string, ReactNode>> = {
  'getting-started': {
    'creating-your-account': (
      <>
        <Intro>
          This article explains how to activate your GroundGame account after receiving an admin invite.
        </Intro>
        <Steps>
          <Step n={1} title="Check your email for an invite from GroundGame.">
            Accounts are not created through an open signup page. An admin at your organization
            sends the invite from within GroundGame, or turns on joining with a code or work email. The email comes from no-reply@groundgameops.com.
          </Step>
          <Step n={2} title="Click the activation link in the email.">
            The link takes you to the account setup page. It is tied to your email address and
            cannot be used by anyone else.
          </Step>
          <Step n={3} title="Set your password.">
            Choose a password at least 12 characters long. You will use this password every time
            you sign in. There is no option to sign in with Google or another provider.
          </Step>
          <Step n={4} title="Land on your dashboard.">
            After setting your password, you are taken directly to the dashboard. Your modules
            and permissions are already configured by your admin - you do not need to set anything
            up before getting started.
          </Step>
        </Steps>
        <Note>
          Invite links expire after 48 hours. If your link has expired, ask your organization admin
          to send a new invite from Settings &gt; Users.
        </Note>
      </>
    ),

    'understanding-the-dashboard': (
      <>
        <Intro>
          This article explains what the dashboard shows and how to read it when you first log in.
        </Intro>
        <Steps>
          <Step n={1} title="Review your module cards.">
            The dashboard shows a card for each module your organization has enabled. Each card
            displays a key metric - for example, the Legislative card shows how many legislators
            are in your directory and how many visits were logged this month.
          </Step>
          <Step n={2} title="Check recent activity.">
            The activity feed on the right side of the dashboard shows the most recent actions
            taken by any member of your organization - visits logged, prospects moved, contributions
            submitted. This gives you a quick read on what your team has been doing.
          </Step>
          <Step n={3} title="Use the quick-action buttons.">
            Below each module card are one or two quick-action buttons for common tasks - for
            example, "Log Visit" on the Legislative card. These take you directly to the relevant
            form without navigating through the module.
          </Step>
          <Step n={4} title="Understand which modules appear.">
            Not all organizations use all four modules. If your organization has not enabled the
            PAC module, for example, you will not see a PAC card on your dashboard. Contact your
            admin if you think a module is missing.
          </Step>
        </Steps>
      </>
    ),

    'navigating-modules': (
      <>
        <Intro>
          This article covers how to navigate between modules and find records quickly.
        </Intro>
        <Steps>
          <Step n={1} title="Find your modules in the top navigation bar.">
            The navigation bar at the top of every page shows the modules your organization has
            enabled. Click a module name to enter it. The current module is highlighted.
          </Step>
          <Step n={2} title="Browse using list views.">
            Each module opens to a list view - a table or kanban board showing all records in
            that module. Use the filters and sort controls at the top of the list to narrow down
            what you see.
          </Step>
          <Step n={3} title="Open a detail view.">
            Click any row or card in a list view to open the full record. Detail views show
            all fields, related records, and history. Use the back button or breadcrumbs to
            return to the list.
          </Step>
          <Step n={4} title="Use global search to find anything fast.">
            Press Cmd+K on Mac or Ctrl+K on Windows to open the global search bar from anywhere
            in the app. Type a name, bill number, or keyword and the results show matches across
            all modules. Click a result to jump directly to that record.
          </Step>
        </Steps>
        <Tip>
          Global search is the fastest way to open a specific legislator, prospect, or candidate
          when you already know their name.
        </Tip>
      </>
    ),

    'your-first-visit-log': (
      <>
        <Intro>
          This article walks through logging your first legislative visit from start to finish.
        </Intro>
        <Steps>
          <Step n={1} title="Go to the Legislative module.">
            Click Legislative in the top navigation bar. You will land on the legislator list view.
          </Step>
          <Step n={2} title="Click Log Visit.">
            The Log Visit button appears in the top-right corner of the Legislative module, and
            also at the top of any individual legislator profile. Either one opens the same form.
          </Step>
          <Step n={3} title="Select the legislator.">
            Start typing the legislator name in the search field. Select the correct name from
            the dropdown. If the legislator does not appear, you need to add them first - see
            Adding Legislators.
          </Step>
          <Step n={4} title="Add attendees.">
            Select everyone from your organization who attended the meeting. You can select
            multiple people. Staff contacts from the legislator office can also be added as
            attendees on the legislator side.
          </Step>
          <Step n={5} title="Select the issues discussed.">
            Check the boxes for each issue on the agenda. If an issue is not in the list, your
            admin can add it from module settings.
          </Step>
          <Step n={6} title="Record any stance changes.">
            If the legislator moved on any issue as a result of this meeting, update their stance
            here. You can leave this blank if there was no change.
          </Step>
          <Step n={7} title="Add notes and save.">
            Use the notes field for anything that does not fit the structured fields - specific
            commitments made, context about the meeting, next steps. Click Save to submit the visit.
          </Step>
        </Steps>
        <Tip>
          If you navigate away from the form before saving, your draft is preserved. Return to
          Log Visit to pick up where you left off.
        </Tip>
      </>
    ),

    'inviting-team-members': (
      <>
        <Intro>
          This article covers how to invite someone to your GroundGame organization and assign them a role.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Settings.">
            Click the Settings link in the navigation or from your user menu. You need Admin
            or Manager access to invite users.
          </Step>
          <Step n={2} title="Open the Users tab.">
            The Users tab shows everyone currently in your organization, including their role
            and account status.
          </Step>
          <Step n={3} title="Click Invite User.">
            Enter the email address of the person you want to invite. The system sends an
            activation email to that address.
          </Step>
          <Step n={4} title="Select a role.">
            Choose from five roles: Admin (full access, including settings and user management),
            Manager (full access to all modules, cannot manage users or settings), Staff
            (day-to-day operations across all modules), Committee Member (PAC voting only,
            no other module access), Read Only (can view all records but cannot create,
            edit, or delete anything).
          </Step>
          <Step n={5} title="Send the invite.">
            Click Send Invite. The person receives an email with an activation link. You can
            see the pending invite on the Users page until they accept.
          </Step>
        </Steps>
        <Note>
          Invite links expire after 48 hours. If the person does not activate in time, return
          to the Users tab and resend the invite.
        </Note>
      </>
    ),
  },

  'legislative': {
    'setting-up-your-organization': (
      <>
        <Intro>
          This checklist is for the administrator of a new GroundGame organization. Most of it takes
          minutes, and you can do the steps in any order.
        </Intro>
        <Steps>
          <Step n={1} title="Sign in and look around.">
            Your account is created when GroundGame sets up your organization. Use the invitation email
            to choose a password, then open the dashboard. You see a card for each module your
            organization has.
          </Step>
          <Step n={2} title="Turn on two-step sign-in for yourself, then require it for administrators.">
            Open your account settings and add an authenticator app. Then, in organization settings, you
            can require two-step sign-in for administrators. Administrators can see the most data, so
            this is the one security setting we suggest switching on first.
          </Step>
          <Step n={3} title="Invite your team and choose roles.">
            Go to Settings &gt; Users and choose Invite user. The four roles are administrator,
            political staff, PAC committee member and read only. To add many people without inviting
            each one, see the article on letting people join.
          </Step>
          <Step n={4} title="Bring in your data.">
            Import legislators, prospects, candidates, volunteers and staff contacts from a CSV. Download
            the template for each first so the columns match, and fix any rows the import flags.
          </Step>
          <Step n={5} title="Set up PAC approvals if you use the PAC module.">
            Define who approves contributions and at what dollar amounts. Until this is done, requests
            have no chain to follow. The committee votes on a secure link and does not need an account.
          </Step>
          <Step n={6} title="Try it on your phone.">
            Add GroundGame to your home screen, open an event while you have signal, and try logging a
            visit or check-in with airplane mode on. It syncs when you reconnect.
          </Step>
        </Steps>
        <Tip>
          Log your first real visit early. Seeing one complete record with a legislator, staff and a
          stance change makes the rest of the setup easier to picture.
        </Tip>
      </>
    ),

    'letting-people-join': (
      <>
        <Intro>
          Administrators can let people ask to join without sending each one an invitation. They can use a
          code you share, or their work email address.
        </Intro>
        <Steps>
          <Step n={1} title="Open Settings, Users, then Joining.">
            Only administrators see this page. Joining is off until you turn it on.
          </Step>
          <Step n={2} title="Choose how people join.">
            Pick &quot;Ask me to approve each person&quot; to review every request, or &quot;Let them in
            automatically&quot; to give a fixed role to anyone who confirms their email. Automatic joining
            can only give political staff or read only access, never administrator or PAC committee.
          </Step>
          <Step n={3} title="Create a code.">
            Choose Create code. You can set how many days it works and how many times it can be used. Share
            it with your members. Replacing the code makes the old one stop working.
          </Step>
          <Step n={4} title="Or verify your email domain.">
            Add your domain, for example yourlocal.org. GroundGame shows a TXT record name and value. Add
            that record in your domain&apos;s DNS settings, then choose Check now. DNS changes can take a few
            hours. Once the domain is verified, people with that email address can ask to join without a
            code. Shared providers such as Gmail cannot be used, and only one organization at a time can
            hold a domain.
          </Step>
          <Step n={5} title="Tell people where to go.">
            People open the join page on your GroundGame address, enter the code (or leave it blank to use
            their work email), their name and a password, and choose Send confirmation email.
          </Step>
          <Step n={6} title="Approve requests.">
            After someone confirms their email, a request appears under &quot;Waiting for you&quot;. Choose
            a role and Approve, or Decline. Administrators are notified when a request arrives.
          </Step>
        </Steps>
        <Note>
          The page always answers the same way, whether or not a code or domain matched, so nobody can use
          it to find out which codes or domains exist. If a person already has a GroundGame login with the
          same email, approving them adds your organization to it and keeps their password.
        </Note>
      </>
    ),

    'adding-legislators': (
      <>
        <Intro>
          This article covers two ways to add legislators: entering them one at a time and importing them in bulk from a CSV file.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Legislative module.">
            Click Legislative in the top navigation bar. You land on the legislator list view.
          </Step>
          <Step n={2} title="To add a single legislator, click Add Legislator.">
            Fill in the form: name, district, chamber, party, and stance. All fields except
            stance are required. Click Save.
          </Step>
          <Step n={3} title="To import multiple legislators, click Import.">
            The import screen has a Download Template link. Click it to get the CSV template
            with the correct column headers.
          </Step>
          <Step n={4} title="Fill in the template and upload it.">
            Enter your legislator data starting on row 3. Do not change the header row.
            Save the file as CSV and upload it on the import screen.
          </Step>
          <Step n={5} title="Map your fields.">
            The field mapper shows your column headers on the left and the GroundGame fields
            on the right. The system attempts fuzzy matching automatically. Review each mapping
            and correct any that did not match correctly.
          </Step>
          <Step n={6} title="Review the preview and confirm.">
            The preview shows the first several rows as they will be imported. Check that names,
            districts, and stances look right. Click Confirm Import to finish.
          </Step>
        </Steps>
        <Tip>
          Stance ratings range from Strong Ally to Strong Oppose. See Understanding Stance Ratings
          for the full list of valid values. The import will reject rows with unrecognized stance values.
        </Tip>
      </>
    ),

    'stance-ratings': (
      <>
        <Intro>
          This article explains the seven-point stance rating scale used to track where each legislator stands on your issues.
        </Intro>
        <Steps>
          <Step n={1} title="Understand the rating scale.">
            There are seven stance ratings, from most supportive to most opposed: Strong Ally,
            Ally, Lean Ally, Neutral, Lean Oppose, Oppose, Strong Oppose. Use the rating that
            best reflects the legislator current position on your organization issues overall.
          </Step>
          <Step n={2} title="Set a stance rating on the legislator profile.">
            Open a legislator record and find the Stance field. Select the appropriate rating
            from the dropdown. Save the record to apply the change.
          </Step>
          <Step n={3} title="Update the stance when it changes.">
            Stances are meant to change over time as you learn more or as the legislator moves
            on issues. You can update the stance directly on the profile or record a change
            as part of a visit log.
          </Step>
          <Step n={4} title="Use stance in list views and filters.">
            The legislator list view shows each person stance at a glance. Use the Stance
            filter to show only allies, only opponents, or any other segment you need.
          </Step>
          <Step n={5} title="See stance history on report cards.">
            The Legislator Report Card shows how a legislator stance has changed over time.
            Each visit log that recorded a stance change appears on this trajectory.
          </Step>
        </Steps>
        <Note>
          Stance is your organization assessment of the legislator - it is not their self-description.
          Two organizations tracking the same person might rate them differently.
        </Note>
      </>
    ),

    'logging-a-visit': (
      <>
        <Intro>
          This article covers how to log a meeting with a legislator, including what to record and how offline logging works.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Log Visit form.">
            From the Legislative module, click Log Visit in the top-right corner. You can also
            open it from a specific legislator profile, which will pre-fill that legislator
            for you.
          </Step>
          <Step n={2} title="Select the legislator.">
            Type the legislator name and select them from the dropdown. You can only log one
            legislator per visit record. If you met with multiple legislators, create separate
            visit logs for each.
          </Step>
          <Step n={3} title="Add attendees from your organization.">
            Select everyone from your team who was in the meeting. This builds the record of
            who has relationships with this legislator. Staff contacts on the legislator side
            can also be added as attendees.
          </Step>
          <Step n={4} title="Select issues discussed.">
            Check each issue that came up during the visit. These issues are configured by your
            admin and reflect your organization legislative priorities.
          </Step>
          <Step n={5} title="Record any stance changes.">
            If the legislator moved on any issue during this meeting, update their stance here.
            Leave this blank if there was no change.
          </Step>
          <Step n={6} title="Add notes and save.">
            Use the notes field for context, specific commitments, or next steps. Click Save
            to submit the visit record.
          </Step>
        </Steps>
        <Tip>
          GroundGame works offline. If you are in a capitol building with no signal, open the
          Log Visit form and fill it in normally. The visit saves locally on your device and
          syncs automatically when you reconnect to the internet.
        </Tip>
        <Note>
          Drafts are auto-saved every few seconds as you fill in the form. If you close the
          browser or lose power, your draft will be waiting when you return.
        </Note>
      </>
    ),

    'managing-staff-contacts': (
      <>
        <Intro>
          This article explains how to add and manage staff contacts on a legislator profile.
        </Intro>
        <Steps>
          <Step n={1} title="Open a legislator profile.">
            From the Legislative module, click any legislator in the list to open their full
            profile.
          </Step>
          <Step n={2} title="Go to the Staff tab.">
            The Staff tab is one of the tabs near the top of the profile page, alongside
            Visits, Bills, and Notes. Click it to see all staff contacts for this legislator.
          </Step>
          <Step n={3} title="Click Add Staff Contact.">
            The form asks for name, title, phone, and email. Titles include Chief of Staff,
            Scheduler, Legislative Aide, Communications Director, District Director, and others.
            Choose the one that matches.
          </Step>
          <Step n={4} title="Save the contact.">
            Click Save. The staff contact now appears on the legislator profile and is available
            as an attendee option when you log visits with this legislator.
          </Step>
          <Step n={5} title="Edit or remove contacts.">
            Click any staff contact in the list to edit their information. Use the Remove option
            to delete a contact who no longer works for the legislator.
          </Step>
        </Steps>
        <Note>
          Staff contacts are shared across your entire organization. Any member of your team
          can see and select them when logging visits.
        </Note>
      </>
    ),

    'tracking-bills': (
      <>
        <Intro>
          This article covers how to track a legislator positions on specific bills and understand the reliability score.
        </Intro>
        <Steps>
          <Step n={1} title="Open a legislator profile and go to the Bills tab.">
            The Bills tab shows all bills you are tracking for this legislator, along with
            their positions and whether they followed through.
          </Step>
          <Step n={2} title="Click Add Bill Position.">
            Enter the bill number and bill name. These are free-text fields, so use whatever
            format matches your tracking system - for example, "HB 1234" or "Workers Protection Act."
          </Step>
          <Step n={3} title="Record the stated and predicted positions.">
            Stated position is what the legislator told you they would do. Predicted position
            is your assessment of what they will actually do, based on the full picture. These
            can match or differ.
          </Step>
          <Step n={4} title="Record the actual vote after the session.">
            Once the bill comes to a vote, return to this record and fill in the actual vote
            field. The system compares stated position to actual vote to build the reliability score.
          </Step>
          <Step n={5} title="Review the reliability score on the legislator profile.">
            The reliability score is a percentage showing how often a legislator votes the way
            they said they would. A high score means they keep their word. This score appears
            on the legislator profile and on the Report Card export.
          </Step>
        </Steps>
        <Tip>
          Track bill positions consistently across your whole directory and the reliability scores
          become a meaningful comparison tool across your legislative universe.
        </Tip>
      </>
    ),

    'running-lobby-reports': (
      <>
        <Intro>
          This article explains how to generate a Lobby Visit Report summarizing your organization meetings with legislators.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Reports in the Legislative module.">
            Click Reports in the Legislative module navigation. You will see a list of available
            report types.
          </Step>
          <Step n={2} title="Select Lobby Visit Report.">
            Click Lobby Visit Report. The report builder opens with filter controls.
          </Step>
          <Step n={3} title="Set the date range.">
            Select the start and end date for the period you want to cover. For a lobby day
            report, this is usually a single day. For a session summary, you might cover
            several months.
          </Step>
          <Step n={4} title="Filter by legislators (optional).">
            Leave the legislator filter blank to include all visits in the date range.
            Or select specific legislators to focus the report on a subset.
          </Step>
          <Step n={5} title="Generate and export the report.">
            Click Generate. The report shows each visit with the date, legislator, attendees,
            issues discussed, and any notes. Click Export PDF to download a formatted version
            for distribution.
          </Step>
        </Steps>
        <Tip>
          Run the Lobby Visit Report at the end of each lobby day while the visits are still
          fresh. The PDF format is ready to share with your leadership or political committee.
        </Tip>
      </>
    ),

    'legislator-report-cards': (
      <>
        <Intro>
          This article explains how to generate a Legislator Report Card showing engagement history, stance trajectory, and bill reliability for a specific legislator.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Reports in the Legislative module.">
            Click Reports in the Legislative module navigation.
          </Step>
          <Step n={2} title="Select Legislator Report Card.">
            Click Legislator Report Card. A dropdown appears to select the legislator you
            want to report on.
          </Step>
          <Step n={3} title="Select the legislator.">
            Start typing the name and select them from the dropdown. You can only generate
            one report card at a time.
          </Step>
          <Step n={4} title="Generate the report.">
            Click Generate. The report card includes: visit history (dates, attendees, issues),
            stance rating over time as a trajectory, bill position reliability score, and
            a summary of contact frequency.
          </Step>
          <Step n={5} title="Export as PDF.">
            Click Export PDF to download the report card. The PDF uses your organization name
            and logo from organization settings.
          </Step>
        </Steps>
        <Tip>
          Report cards are useful before renewal or re-endorsement discussions. They give your
          political committee a single document summarizing the full relationship history.
        </Tip>
      </>
    ),
  },

  'pipeline': {
    'adding-prospects': (
      <>
        <Intro>
          This article covers three ways to add a new prospect to the pipeline.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Pipeline module.">
            Click Pipeline in the top navigation bar. The module opens to the kanban view
            by default.
          </Step>
          <Step n={2} title="Click Add Prospect.">
            The Add Prospect button appears in the top-right corner of the Pipeline module.
            Click it to open the form.
          </Step>
          <Step n={3} title="Fill in the basic information.">
            Enter the prospect name, contact info (email, phone), and any notes you have.
            These fields are the starting point for the cultivation record.
          </Step>
          <Step n={4} title="Select a pipeline stage.">
            Choose the stage that reflects where this person is right now. Most new prospects
            start at On Radar. The stages are: On Radar, Cultivating, Candidate, Elected.
          </Step>
          <Step n={5} title="Assign to a cohort (optional).">
            If this prospect belongs to an active cultivation program, select the cohort here.
            You can also assign cohorts later from the prospect profile.
          </Step>
          <Step n={6} title="Save the record.">
            Click Save. The prospect card appears on the kanban board in the column matching
            their stage.
          </Step>
        </Steps>
        <Note>
          You can also create a prospect record from an existing legislator profile (if someone
          stepped away from office and is considering a run again) or by converting a pipeline
          prospect from another module. These paths carry over existing contact data so you
          do not have to re-enter it.
        </Note>
      </>
    ),

    'using-the-kanban': (
      <>
        <Intro>
          This article explains how the Pipeline kanban board works and how to use it to manage your prospect stages.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Pipeline module.">
            Click Pipeline in the top navigation bar. The kanban view loads automatically.
          </Step>
          <Step n={2} title="Read the columns.">
            There are four columns representing the pipeline stages: On Radar (early identification),
            Cultivating (active relationship building), Candidate (officially running for office),
            Elected (won election). Each card in a column is one prospect.
          </Step>
          <Step n={3} title="Drag a card to advance a prospect.">
            Click and hold any prospect card, then drag it to the column representing their
            new stage. Release to drop. The stage updates immediately.
          </Step>
          <Step n={4} title="Click a card to open the full profile.">
            Click (without dragging) any prospect card to open their full profile. The profile
            shows contact info, touchpoint history, cohort assignments, and all other details.
          </Step>
          <Step n={5} title="Filter the board by cohort.">
            Use the cohort filter at the top of the kanban to show only prospects in a specific
            cultivation program. This is useful for running a board meeting focused on one cohort.
          </Step>
        </Steps>
        <Tip>
          The kanban view gives you a snapshot of your whole pipeline. Switch to the list view
          if you need to sort, filter, or export prospect records.
        </Tip>
      </>
    ),

    'logging-touchpoints': (
      <>
        <Intro>
          This article explains how to log touchpoints on a prospect profile to build a relationship history.
        </Intro>
        <Steps>
          <Step n={1} title="Open the prospect profile.">
            Click any prospect card on the kanban or find them in the list view. Click their
            name to open the full profile.
          </Step>
          <Step n={2} title="Go to the Touchpoints tab.">
            Click the Touchpoints tab near the top of the profile. All previous touchpoints
            are listed here in reverse chronological order.
          </Step>
          <Step n={3} title="Click Add Touchpoint.">
            The form opens. Select the type of interaction: Meeting, Call, Email, or Event.
            Each type has a slightly different set of fields.
          </Step>
          <Step n={4} title="Enter the date, notes, and outcome.">
            Record the date of the interaction, what was discussed, and what was agreed or
            learned. Be specific - this record is what lets someone else pick up the relationship
            without starting from scratch.
          </Step>
          <Step n={5} title="Set a next action (optional).">
            If there is a clear next step, enter it here with a due date. This creates a
            reminder that surfaces on the prospect profile and in your activity queue.
          </Step>
          <Step n={6} title="Save the touchpoint.">
            Click Save. The touchpoint appears in the history tab and the prospect card
            shows when the last touchpoint occurred.
          </Step>
        </Steps>
      </>
    ),

    'managing-cohorts': (
      <>
        <Intro>
          This article covers how to create cohorts and use them to organize prospects into cultivation programs.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Cohorts in the Pipeline module.">
            Click Pipeline in the navigation bar, then select the Cohorts tab. You will see
            all existing cohorts and the number of prospects in each.
          </Step>
          <Step n={2} title="Click Create Cohort.">
            Enter a name for the cohort. Good cohort names describe the program and often
            include a year - for example, "Women in Politics 2026" or "Next Gen Leaders."
            Click Save.
          </Step>
          <Step n={3} title="Assign prospects to the cohort.">
            Open a prospect profile and find the Cohorts field. Select the cohort from the
            dropdown. A prospect can belong to more than one cohort. You can also add
            multiple prospects to a cohort at once from the cohort view.
          </Step>
          <Step n={4} title="Filter the kanban by cohort.">
            On the kanban board, use the cohort filter dropdown at the top to show only
            prospects in a specific cohort. This is useful for focusing a review on one program.
          </Step>
          <Step n={5} title="Review cohort engagement from the Cohorts tab.">
            Click any cohort in the Cohorts tab to see all its prospects, their current
            stage, and when the last touchpoint occurred with each one.
          </Step>
        </Steps>
        <Tip>
          Create cohorts before you start adding prospects to them. It is easier to assign
          a cohort at prospect creation than to go back and add it to every existing record.
        </Tip>
      </>
    ),

    'graduating-a-prospect': (
      <>
        <Intro>
          This article explains how to graduate a pipeline prospect to a legislator record after they win an election.
        </Intro>
        <Steps>
          <Step n={1} title="Open the prospect profile.">
            Find the prospect on the kanban board or in the list view. Click their name to
            open the full profile.
          </Step>
          <Step n={2} title="Click Graduate.">
            The Graduate button appears at the top of the profile. Click it to start the
            graduation process.
          </Step>
          <Step n={3} title="Confirm the graduation.">
            A confirmation dialog appears with a summary of the data that will carry over.
            Review it and click Confirm.
          </Step>
          <Step n={4} title="Review the new legislator record.">
            After confirmation, the system creates a legislator record and links you to it.
            The legislator profile includes all touchpoints, cohort memberships, and notes
            from the prospect record.
          </Step>
          <Step n={5} title="Fill in legislator-specific fields.">
            Add the legislator district, chamber, party, and initial stance rating. These
            fields do not exist on prospect records and need to be entered now.
          </Step>
        </Steps>
        <Note>
          After graduation, the prospect card moves to the Elected column on the kanban. The
          record stays visible in the pipeline view as a historical reference, but all active
          work happens in the Legislative module.
        </Note>
      </>
    ),

    'importing-prospects': (
      <>
        <Intro>
          This article covers how to import a batch of prospects from a CSV file into the Pipeline module.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Import in the Pipeline module.">
            Click Pipeline in the navigation bar, then click the Import button.
          </Step>
          <Step n={2} title="Download the CSV template.">
            Click the Download Template link on the import screen. The template includes the
            correct column headers and a reference guide in the second row.
          </Step>
          <Step n={3} title="Fill in your data.">
            Enter prospect data starting on row 3. Include name, email, phone, pipeline stage,
            and cohort as needed. Do not change or delete the header row.
          </Step>
          <Step n={4} title="Upload the file.">
            Click Choose File and select your completed CSV. The system reads the file and
            takes you to the field mapping screen.
          </Step>
          <Step n={5} title="Map your fields.">
            The field mapper shows your column headers on the left and the GroundGame fields
            on the right. The system attempts fuzzy matching automatically. Confirm or correct
            each mapping.
          </Step>
          <Step n={6} title="Review the preview and confirm.">
            The preview shows the first several rows as they will be imported. Check that
            names and stages look right. Click Confirm Import to finish.
          </Step>
        </Steps>
        <Tip>
          The field mapper handles fuzzy matching well for common column names, but always
          review the preview carefully before confirming. A mismatched field is easy to
          catch in the preview and much harder to fix after import.
        </Tip>
      </>
    ),
  },

  'pac': {
    'adding-candidates': (
      <>
        <Intro>
          This article covers how to add a PAC candidate - either from scratch or by linking to an existing record.
        </Intro>
        <Steps>
          <Step n={1} title="Open the PAC module and go to Candidates.">
            Click PAC in the top navigation bar, then select the Candidates tab.
          </Step>
          <Step n={2} title="Click Add Candidate.">
            The candidate form opens. Fill in name, office sought, party, election date, and
            contact information. These fields are required for contribution requests and reporting.
          </Step>
          <Step n={3} title="Save the record.">
            Click Save. The candidate now appears in the candidates list and can be selected
            when creating contribution requests.
          </Step>
          <Step n={4} title="Alternative: create from a pipeline prospect.">
            If this candidate is already in your pipeline, open their prospect profile and
            click Create Candidate Record. This carries over name and contact info without
            re-entering it.
          </Step>
          <Step n={5} title="Alternative: create from a legislator record.">
            If an endorsed legislator is running for a different seat, open their legislator
            profile and click Create Candidate Record. Their existing history stays in the
            legislative record while the PAC tracks the contribution side separately.
          </Step>
        </Steps>
        <Tip>
          Creating from an existing record reduces duplicate data entry and keeps the same
          person connected across the system. Contributions, legislative visits, and pipeline
          history all link back to the same underlying contact.
        </Tip>
      </>
    ),

    'submitting-contribution': (
      <>
        <Intro>
          This article explains how to submit a contribution request and track it through the approval process.
        </Intro>
        <Steps>
          <Step n={1} title="Open the PAC module and go to Contributions.">
            Click PAC in the top navigation bar, then select the Contributions tab.
          </Step>
          <Step n={2} title="Click New Request.">
            The contribution request form opens.
          </Step>
          <Step n={3} title="Select the candidate.">
            Start typing the candidate name and select them from the dropdown. If the candidate
            is not in the list, you need to add them first - see Adding Candidates.
          </Step>
          <Step n={4} title="Enter the contribution amount.">
            Type the dollar amount. The amount determines which approval levels the request
            will pass through, based on the thresholds your admin has configured.
          </Step>
          <Step n={5} title="Add justification notes.">
            Explain why this contribution makes sense - the candidate position on your key
            issues, the electoral context, endorsement history. Approvers will see this
            when reviewing the request.
          </Step>
          <Step n={6} title="Submit the request.">
            Click Submit. The request enters the approval workflow and its status changes
            to Submitted. You can track its progress from the Contributions list.
          </Step>
        </Steps>
        <Tip>
          Write specific justification notes. Approvers at higher levels may not know the
          candidate well. A clear justification speeds up review and gives approvers what
          they need to vote confidently.
        </Tip>
      </>
    ),

    'approval-workflow': (
      <>
        <Intro>
          This article explains how contribution requests move through your organization approval process from submission to attorney notification.
        </Intro>
        <Steps>
          <Step n={1} title="Submitted.">
            After a contribution request is submitted, it enters the first approval level.
            The relevant approvers are notified by email.
          </Step>
          <Step n={2} title="Under Review.">
            Approvers at the current level review the request. Depending on how that level
            is configured, one person might be able to approve (sign-off level) or the
            request may require a group vote (committee level).
          </Step>
          <Step n={3} title="Committee Vote (if required).">
            If the dollar amount meets the threshold for a committee vote, committee members
            receive a secure voting link by email. See Committee Voting for details.
          </Step>
          <Step n={4} title="Approved.">
            Once all required levels have approved, the request status changes to Approved.
            The full approval history is recorded: who reviewed, when, and what they decided.
          </Step>
          <Step n={5} title="Attorney Notified.">
            After final approval, the system automatically sends a notification to your
            designated attorney with the contribution details, approval history, and vote record.
          </Step>
        </Steps>
        <Note>
          Your organization can configure up to five approval levels, each with a dollar
          threshold that determines which requests pass through that level. Contact your admin
          to review or change the approval levels for your PAC.
        </Note>
      </>
    ),

    'committee-voting': (
      <>
        <Intro>
          This article explains how to vote on a contribution request as a committee member.
        </Intro>
        <Steps>
          <Step n={1} title="Check your email for a voting notification.">
            When a contribution request reaches a committee vote level, every committee member
            receives an email with the request details and a secure voting link.
          </Step>
          <Step n={2} title="Click the voting link.">
            The link takes you to the voting page. You do not need to log into GroundGame to
            vote. The link is unique to you and expires after the voting period closes.
          </Step>
          <Step n={3} title="Review the contribution details.">
            The voting page shows the candidate, the contribution amount, the justification
            notes, and the prior approval history. Read all of this before voting.
          </Step>
          <Step n={4} title="Cast your vote.">
            Click Approve or Deny. You can add a brief comment explaining your vote. After
            you submit, your vote is recorded permanently and cannot be changed.
          </Step>
          <Step n={5} title="Wait for the result.">
            After all committee members have voted (or the voting deadline passes), the system
            tallies the result. If the vote passes, the request moves to the next approval
            level. If it fails, the request is denied.
          </Step>
        </Steps>
        <Note>
          Tied vote behavior depends on your organization configuration. The system can be set
          to automatically deny a tie, require a revote, or escalate to the next approval level.
          Your admin sets this in PAC module settings.
        </Note>
      </>
    ),

    'expenditure-accounts': (
      <>
        <Intro>
          This article explains how to set up and manage expenditure accounts for tracking PAC budget utilization.
        </Intro>
        <Steps>
          <Step n={1} title="Go to PAC Settings.">
            Click PAC in the navigation bar, then go to Settings within the PAC module.
          </Step>
          <Step n={2} title="Open Expenditure Accounts.">
            Click the Expenditure Accounts tab. Any existing accounts are listed here with
            their current budget and utilization.
          </Step>
          <Step n={3} title="Click Add Account.">
            Enter a name for the account (for example, "State Legislative," "Federal PAC," or
            "General Fund") and the total budget for this account.
          </Step>
          <Step n={4} title="Save the account.">
            Click Save. The account is now available as a selection when contribution requests
            are submitted.
          </Step>
          <Step n={5} title="Monitor utilization on the PAC dashboard.">
            The PAC dashboard shows each account budget, amount committed (approved requests),
            and remaining balance. This updates automatically as contribution requests are approved.
          </Step>
        </Steps>
        <Tip>
          Set up your expenditure accounts before staff start submitting contribution requests.
          It is harder to assign accounts to existing requests than to have them available from
          the start.
        </Tip>
      </>
    ),

    'pac-financial-reports': (
      <>
        <Intro>
          This article covers the two financial reports available in the PAC module and when to use each.
        </Intro>
        <Steps>
          <Step n={1} title="Open Reports in the PAC module.">
            Click PAC in the top navigation bar, then click Reports.
          </Step>
          <Step n={2} title="Use the PAC Dashboard for an overview.">
            Click PAC Dashboard to see a summary of contributions by status (submitted, under
            review, approved, denied), expenditure account utilization, and the number of
            requests currently in the approval pipeline.
          </Step>
          <Step n={3} title="Use the Board Transaction Report for formal meetings.">
            Click Board Transaction Report to generate a formal record of approved contributions
            in a date range. This report includes signature lines for board sign-off and is
            formatted for distribution at board meetings.
          </Step>
          <Step n={4} title="Set the date range.">
            Both reports let you filter by date range. For board meetings, set the range to
            cover the period since the last meeting.
          </Step>
          <Step n={5} title="Export as PDF.">
            Click Export PDF on either report. The PDF uses your organization name and logo
            from organization settings.
          </Step>
        </Steps>
        <Tip>
          Run the Board Transaction Report before every PAC board meeting. It gives the board
          a clean record of what was approved and by whom, without requiring anyone to navigate
          the software during the meeting.
        </Tip>
      </>
    ),

    'attorney-notifications': (
      <>
        <Intro>
          This article explains how the attorney notification system works and how to configure it.
        </Intro>
        <Steps>
          <Step n={1} title="Understand when notifications are sent.">
            The system sends an automatic email to your designated attorney when a contribution
            request completes the full approval workflow. The notification goes out after every
            required level has approved and the final status is set to Approved.
          </Step>
          <Step n={2} title="Understand what the notification contains.">
            The attorney notification email includes: the candidate name and office, the
            contribution amount, the approval history (who approved, at what level, and when),
            and the committee vote record if a committee vote was required.
          </Step>
          <Step n={3} title="Configure the attorney email address.">
            Go to PAC module settings. Find the Attorney Notification field and enter the
            attorney email address. Save the settings. All future approved contributions
            will notify this address.
          </Step>
          <Step n={4} title="Update the address when your attorney changes.">
            Return to PAC settings and update the attorney email address if your legal
            counsel changes. Notifications sent before the change are not resent.
          </Step>
        </Steps>
        <Note>
          The attorney notification is a one-way email. The attorney does not have an account
          in GroundGame and cannot access the system through the notification link. If your
          attorney needs to review records, your admin can grant them Read Only access.
        </Note>
      </>
    ),
  },

  'volunteers': {
    'creating-a-campaign': (
      <>
        <Intro>
          This article explains how to create a campaign, which is the container that groups related volunteer events together.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Volunteers module.">
            Click Volunteers in the top navigation bar. The module opens to the Campaigns view.
          </Step>
          <Step n={2} title="Click Create Campaign.">
            The campaign form opens. Enter a name, a description, and the date range for
            the campaign. A good name describes the program - for example, "Fall 2026 Canvass
            Program" or "GOTV Week."
          </Step>
          <Step n={3} title="Save the campaign.">
            Click Save. The campaign appears in the Campaigns list. You can now create events
            inside it.
          </Step>
          <Step n={4} title="Add events to the campaign.">
            From the campaign view, click Add Event to create events within this campaign.
            All events you create are associated with the campaign and appear on the campaign
            summary page. See Creating Events for the full event setup process.
          </Step>
        </Steps>
        <Tip>
          Create your campaign before creating events - you select the campaign when creating
          each event, and it cannot be added to a campaign retroactively.
        </Tip>
      </>
    ),

    'creating-events': (
      <>
        <Intro>
          This article explains the three event types in the Volunteers module and how to set up each one.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Volunteers module and go to Events.">
            Click Volunteers in the navigation bar, then select the Events tab.
          </Step>
          <Step n={2} title="Click Create Event.">
            The event creation form opens. The first choice is event type. The type determines
            the fields available and how check-in works.
          </Step>
          <Step n={3} title="Choose the event type.">
            Volunteer: for structured shifts with specific roles - phone banks, canvassing,
            poll monitoring. Attendees sign up for specific roles. Attendance: for open events
            like rallies, town halls, or member meetings where you just need a headcount.
            Paid: for ticketed events like fundraisers or galas where attendees pay to attend.
          </Step>
          <Step n={4} title="Fill in the event details.">
            Enter the event name, date, time, location, and capacity. Volunteer events
            also ask for shift details and role names. Paid events ask for ticket price.
          </Step>
          <Step n={5} title="Save the event.">
            Click Save. The event is created and a public signup page is generated with your
            organization branding. You can find the signup link on the event page to share
            with attendees.
          </Step>
        </Steps>
        <Tip>
          Set your check-in method immediately after creating the event. Check-in configuration
          affects what attendees see on the signup page and how staff will manage the door.
          See Setting Up Event Check-In for the full options.
        </Tip>
      </>
    ),

    'setting-up-check-in': (
      <>
        <Intro>
          This article explains the four check-in methods available for events and how to configure them.
        </Intro>
        <Steps>
          <Step n={1} title="Open the event and go to Check-In Settings.">
            Click any event to open it, then click the Check-In Settings tab. You will see
            the four check-in method options.
          </Step>
          <Step n={2} title="Enable Geofenced check-in (optional).">
            With geofenced check-in, attendees open GroundGame on their phone and check in
            themselves when they are physically near the event location. Enable it and set
            the location address - the system calculates the geofence radius automatically.
          </Step>
          <Step n={3} title="Enable QR Code check-in (optional).">
            With QR code check-in, you generate a QR code to display at the venue. Attendees
            scan it with their phone to check in. Click Generate QR Code to create the code.
            Print it or display it on a screen at the entrance.
          </Step>
          <Step n={4} title="Enable Staff Lookup (optional).">
            With staff lookup, a staff member at the entrance searches for the attendee by
            name and marks them as checked in. This is useful for events with older attendees
            who may not use their phones for check-in.
          </Step>
          <Step n={5} title="Enable Walk-In (optional).">
            Walk-in lets staff register someone on the spot who was not on the pre-registered
            list. They enter the person name and contact info to create a new record and
            mark them as checked in simultaneously.
          </Step>
          <Step n={6} title="Save the check-in settings.">
            You can enable any combination of methods. Click Save. The methods take effect
            immediately.
          </Step>
        </Steps>
        <Tip>
          Enable at least two check-in methods for every event. If one method has a technical
          problem - bad signal for geofencing, a printer issue for QR codes - you can fall
          back to another immediately without disrupting the event.
        </Tip>
      </>
    ),

    'offline-check-in': (
      <>
        <Intro>
          This article explains how to use GroundGame for event check-in at venues with no internet signal.
        </Intro>
        <Steps>
          <Step n={1} title="Install GroundGame on your device before the event.">
            Open GroundGame in your mobile browser while you have internet. Use the browser
            menu to add it to your home screen (the option is labeled "Add to Home Screen"
            on both iOS and Android). This installs GroundGame as a web app on your device.
          </Step>
          <Step n={2} title="Open the event while you still have signal.">
            Before you leave for the venue, open the specific event page in GroundGame.
            The app caches the event data - attendee list, check-in settings, and all - on
            your device. You must do this while online at least once.
          </Step>
          <Step n={3} title="Check in attendees at the venue.">
            At the venue, open GroundGame from your home screen. Even with no signal, the
            event page loads and check-in works. Checked-in records save locally on the device.
          </Step>
          <Step n={4} title="Sync when you reconnect.">
            When you return to an area with signal, open GroundGame. It detects the unsynced
            check-ins and uploads them automatically. You do not need to do anything manually.
          </Step>
        </Steps>
        <Note>
          The offline cache only includes the attendee list that was pre-registered before
          you went offline. Walk-in registration for brand-new attendees (people not already
          on the list) also saves locally and syncs when you reconnect.
        </Note>
      </>
    ),

    'sending-outreach': (
      <>
        <Intro>
          This article covers how to send outreach emails to volunteers using the Volunteers module.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Outreach in the Volunteers module.">
            Click Volunteers in the navigation bar, then select the Outreach tab.
          </Step>
          <Step n={2} title="Click Create Email.">
            The email builder opens. You will select recipients, write the message, and
            send - all from this screen.
          </Step>
          <Step n={3} title="Select recipients.">
            Filter by campaign, event, or volunteer status. For example, you can send to
            everyone who attended a specific event, everyone signed up for an upcoming event,
            or all volunteers in a campaign.
          </Step>
          <Step n={4} title="Write your message.">
            Enter a subject line and message body. Use merge fields to personalize - for
            example, type {'{{first_name}}'} to insert each recipient first name, or
            {'{{event_name}}'} and {'{{event_date}}'} for event details. The available merge fields
            are listed below the message editor.
          </Step>
          <Step n={5} title="Preview the email.">
            Click Preview to see how the message will look with merge fields filled in,
            using a sample recipient. Check for formatting issues and verify that the merge
            fields display correctly.
          </Step>
          <Step n={6} title="Send.">
            Click Send to deliver the email. Delivery status updates in the Outreach log
            within a few minutes.
          </Step>
        </Steps>
        <Tip>
          Always preview before sending. Merge fields that fail silently - for example, a
          recipient with no first name on file - will show blank instead of a name.
        </Tip>
      </>
    ),

    'managing-volunteers': (
      <>
        <Intro>
          This article explains how to view and manage volunteer records in the Volunteers module.
        </Intro>
        <Steps>
          <Step n={1} title="Go to the People tab in the Volunteers module.">
            Click Volunteers in the navigation bar, then select the People tab. This shows
            everyone who has ever participated in any event in your organization.
          </Step>
          <Step n={2} title="Filter the list.">
            Use the filter controls to narrow the list. Filter by campaign to see everyone
            involved in a specific program, by event to see who attended a specific event,
            or by date range to see who was active in a given period.
          </Step>
          <Step n={3} title="Open a volunteer profile.">
            Click any name to open their profile. The profile shows their full participation
            history: every event they attended, every campaign they were part of, and when
            they last participated.
          </Step>
          <Step n={4} title="Understand the unified people system.">
            Volunteer records are not separate from the rest of the platform. The same person
            who appears in the Volunteers module may also appear in the Legislative module
            as a staff contact, or in the Pipeline as a prospect. Updates to contact info
            in one place apply across the platform.
          </Step>
        </Steps>
        <Note>
          You cannot manually create a volunteer record from the People tab. Volunteer records
          are created automatically when someone signs up for an event or is added as a
          walk-in at check-in.
        </Note>
      </>
    ),
  },

  'imports': {
    'importing-legislators': (
      <>
        <Intro>
          This article covers how to import legislators from a CSV file into the Legislative module.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Legislative module and click Import.">
            Click Legislative in the navigation bar, then click the Import button in the
            top-right corner.
          </Step>
          <Step n={2} title="Download the template.">
            Click the Download Template link. The template CSV includes the correct column
            headers and a field reference guide in the second row.
          </Step>
          <Step n={3} title="Fill in your data.">
            Enter legislator data starting on row 3. The key fields are: name, district,
            chamber, party, and stance. For valid values, see Understanding Field Values.
            Do not modify the header row.
          </Step>
          <Step n={4} title="Upload the file.">
            Click Choose File on the import screen and select your completed CSV.
          </Step>
          <Step n={5} title="Map your fields.">
            The field mapper shows your column headers and the matching GroundGame fields.
            Review each mapping and correct any that did not match automatically.
          </Step>
          <Step n={6} title="Review the preview and confirm.">
            Check the preview for any formatting issues - particularly stance values and
            chamber names. Click Confirm Import when everything looks correct.
          </Step>
        </Steps>
      </>
    ),

    'importing-prospects': (
      <>
        <Intro>
          This article covers how to import pipeline prospects from a CSV file into the Pipeline module.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Pipeline module and click Import.">
            Click Pipeline in the navigation bar, then click the Import button.
          </Step>
          <Step n={2} title="Download the template.">
            Click Download Template to get the prospect CSV template with the correct headers.
          </Step>
          <Step n={3} title="Fill in your data.">
            Enter prospect data starting on row 3. Fields include name, email, phone, and
            pipeline stage. For valid stage values, see Understanding Field Values. Do not
            modify the header row.
          </Step>
          <Step n={4} title="Upload the file.">
            Click Choose File and select your completed CSV.
          </Step>
          <Step n={5} title="Map your fields.">
            Review the field mappings in the mapper. Correct any that the system did not
            match automatically.
          </Step>
          <Step n={6} title="Review the preview and confirm.">
            Check that names and stages look right in the preview, then click Confirm Import.
          </Step>
        </Steps>
      </>
    ),

    'importing-candidates': (
      <>
        <Intro>
          This article covers how to import PAC candidates from a CSV file into the PAC module.
        </Intro>
        <Steps>
          <Step n={1} title="Open the PAC module and click Import.">
            Click PAC in the navigation bar, then click the Import button.
          </Step>
          <Step n={2} title="Download the template.">
            Click Download Template to get the candidate CSV template with the correct headers.
          </Step>
          <Step n={3} title="Fill in your data.">
            Enter candidate data starting on row 3. Fields include name, office sought, party,
            election date, and contact info. For valid party values, see Understanding Field Values.
            Do not modify the header row.
          </Step>
          <Step n={4} title="Upload the file.">
            Click Choose File and select your completed CSV.
          </Step>
          <Step n={5} title="Map your fields.">
            Review the field mappings. Correct any mismatches, paying particular attention
            to the election date format.
          </Step>
          <Step n={6} title="Review the preview and confirm.">
            Check the preview, then click Confirm Import.
          </Step>
        </Steps>
      </>
    ),

    'importing-volunteers': (
      <>
        <Intro>
          This article covers how to import volunteer contact records from a CSV file into the Volunteers module.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Volunteers module and click Import.">
            Click Volunteers in the navigation bar, then click the Import button.
          </Step>
          <Step n={2} title="Download the template.">
            Click Download Template to get the volunteer CSV template with the correct headers.
          </Step>
          <Step n={3} title="Fill in your data.">
            Enter volunteer data starting on row 3. Fields include name, email, and phone.
            Do not modify the header row.
          </Step>
          <Step n={4} title="Upload the file.">
            Click Choose File and select your completed CSV.
          </Step>
          <Step n={5} title="Map your fields and confirm.">
            Review the field mappings, check the preview, and click Confirm Import.
          </Step>
        </Steps>
        <Note>
          Importing volunteers creates contact records but does not add them to any campaign
          or event. Assign them to campaigns or events after the import is complete.
        </Note>
      </>
    ),

    'importing-staff-contacts': (
      <>
        <Intro>
          This article covers how to import legislative staff contacts in bulk from a CSV file.
        </Intro>
        <Steps>
          <Step n={1} title="Open the Legislative module and click Staff Import.">
            Click Legislative in the navigation bar. Look for the Staff Import option in the
            import menu - it is separate from the standard legislator import.
          </Step>
          <Step n={2} title="Download the template.">
            Click Download Template to get the staff contacts CSV template with the correct headers.
          </Step>
          <Step n={3} title="Fill in your data.">
            Enter staff contact data starting on row 3. Fields include: name, title, phone,
            email, and the name of the associated legislator. The legislator association column
            must match the name of a legislator already in your system exactly.
          </Step>
          <Step n={4} title="Upload the file.">
            Click Choose File and select your completed CSV.
          </Step>
          <Step n={5} title="Map your fields.">
            Review the field mappings. Pay special attention to the legislator association
            field - if it does not match an existing legislator name, that row will fail.
          </Step>
          <Step n={6} title="Review the preview and confirm.">
            The preview flags any rows where the legislator association did not match a
            known legislator. Correct those in your CSV and re-upload, or remove those rows
            and add the contacts manually after the import.
          </Step>
        </Steps>
        <Tip>
          Import your legislators before importing staff contacts. The staff import requires
          the associated legislators to already exist in the system.
        </Tip>
      </>
    ),

    'field-values': (
      <>
        <Intro>
          This article lists the valid values for key fields that are validated during CSV imports.
        </Intro>

        <div className="mt-6 space-y-8">
          <div>
            <p className="font-medium text-text mb-2">Stance</p>
            <p className="text-[14px] text-text-2 leading-[1.65] mb-2">
              Used in the Legislative module to rate a legislator position on your issues.
            </p>
            <ul className="text-[14px] text-text-2 space-y-1 pl-4">
              <li>Strong Ally</li>
              <li>Ally</li>
              <li>Lean Ally</li>
              <li>Neutral</li>
              <li>Lean Oppose</li>
              <li>Oppose</li>
              <li>Strong Oppose</li>
            </ul>
          </div>

          <div>
            <p className="font-medium text-text mb-2">Party</p>
            <p className="text-[14px] text-text-2 leading-[1.65] mb-2">
              Used for legislators and candidates.
            </p>
            <ul className="text-[14px] text-text-2 space-y-1 pl-4">
              <li>Democratic</li>
              <li>Republican</li>
              <li>Independent</li>
              <li>Nonpartisan</li>
              <li>Other</li>
            </ul>
          </div>

          <div>
            <p className="font-medium text-text mb-2">Chamber</p>
            <p className="text-[14px] text-text-2 leading-[1.65] mb-2">
              The legislative body the legislator serves in.
            </p>
            <ul className="text-[14px] text-text-2 space-y-1 pl-4">
              <li>Senate</li>
              <li>Assembly</li>
              <li>House</li>
              <li>City Council</li>
              <li>County Board</li>
              <li>Other</li>
            </ul>
          </div>

          <div>
            <p className="font-medium text-text mb-2">Pipeline Stage</p>
            <p className="text-[14px] text-text-2 leading-[1.65] mb-2">
              The current stage of a prospect in the candidate pipeline.
            </p>
            <ul className="text-[14px] text-text-2 space-y-1 pl-4">
              <li>On Radar</li>
              <li>Cultivating</li>
              <li>Candidate</li>
              <li>Elected</li>
            </ul>
          </div>

          <div>
            <p className="font-medium text-text mb-2">Event Type</p>
            <p className="text-[14px] text-text-2 leading-[1.65] mb-2">
              The check-in and registration behavior for a volunteer event.
            </p>
            <ul className="text-[14px] text-text-2 space-y-1 pl-4">
              <li>Volunteer</li>
              <li>Attendance</li>
              <li>Paid</li>
            </ul>
          </div>
        </div>

        <Note>
          CSV imports validate these fields exactly - including capitalization. If a row contains
          "democrat" instead of "Democratic," that row will fail validation. Use the template
          reference guide (second row) to see examples of each value.
        </Note>
      </>
    ),

    'downloading-templates': (
      <>
        <Intro>
          This article explains where to find CSV import templates and how to fill them in correctly.
        </Intro>
        <Steps>
          <Step n={1} title="Find the template link on the import screen.">
            Every module with an import feature has a Download Template link on the import
            screen. Go to the relevant module, click Import, and look for the Download Template
            link at the top of the import screen.
          </Step>
          <Step n={2} title="Open the template in a spreadsheet application.">
            Open the downloaded CSV file in Excel, Google Sheets, or any spreadsheet
            application. You will see two header rows.
          </Step>
          <Step n={3} title="Read the reference guide in row 2.">
            Row 2 contains a field reference guide - for each column it shows valid values,
            format requirements, and whether the field is required or optional. Read this
            row before filling in your data.
          </Step>
          <Step n={4} title="Enter your data starting on row 3.">
            Type your data in row 3 and below. Do not delete or modify row 1 (the column
            headers) or row 2 (the reference guide). The import process reads these rows
            to understand the file structure.
          </Step>
          <Step n={5} title="Save as CSV before uploading.">
            When you are done, save the file as CSV (not .xlsx or .ods). The import screen
            only accepts CSV format. In Excel, use "Save As" and choose "CSV (Comma delimited)."
            In Google Sheets, use File &gt; Download &gt; CSV.
          </Step>
        </Steps>
        <Tip>
          If you already have data in another format, copy it into the template rather than
          adding columns to your existing file. The field mapper can handle column name
          differences, but the reference guide in row 2 is only in the template.
        </Tip>
      </>
    ),

    'exporting-data': (
      <>
        <Intro>
          This article explains how to export records from any module as a CSV file.
        </Intro>
        <Steps>
          <Step n={1} title="Go to the list view you want to export.">
            Navigate to the relevant module and open the list view. You can export from
            the legislator list, prospect list, candidate list, volunteer people tab,
            or contributions list.
          </Step>
          <Step n={2} title="Apply filters (optional).">
            If you want a subset of records, use the filter controls to narrow the list
            before exporting. For example, filter by stance to export only your allied
            legislators, or filter by campaign to export volunteers from a specific program.
          </Step>
          <Step n={3} title="Click Export.">
            The Export button appears in the top-right area of any list view. Click it.
            The system generates a CSV with all currently visible records and the download
            starts immediately.
          </Step>
          <Step n={4} title="Open the downloaded file.">
            The CSV file downloads to your default downloads folder. Open it in Excel,
            Google Sheets, or any spreadsheet application. The export includes all visible
            columns in the order they appear in the list view.
          </Step>
        </Steps>
        <Note>
          Exports respect your active filters and sort order. If you filtered to show only
          allied legislators sorted by district, the export contains exactly those records
          in that order. Adjust your view before exporting if you need a different subset.
        </Note>
      </>
    ),
  },

  'admin': {
    'managing-users': (
      <>
        <Intro>
          This article covers how to view, invite, and manage user accounts in your organization.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Settings and open the Users tab.">
            Click Settings in the navigation or your user menu. The Users tab shows everyone
            in your organization - their name, email, role, and account status (active, pending,
            or deactivated).
          </Step>
          <Step n={2} title="Invite a new user.">
            Click Invite User. Enter the email address, select a role, and click Send Invite.
            The person receives an activation email. Their status shows as Pending until they
            activate their account.
          </Step>
          <Step n={3} title="Change a user role.">
            Click any active user to open their settings. Change the Role dropdown and save.
            The new role takes effect immediately on their next page load.
          </Step>
          <Step n={4} title="Deactivate an account.">
            Click a user to open their settings. Click Deactivate Account. The account is
            disabled immediately - the person cannot log in. Their historical records are
            preserved. You can reactivate the account later if needed.
          </Step>
          <Step n={5} title="Understand the five roles.">
            Admin: full access including settings, user management, and all modules. Manager:
            full access to all modules, cannot manage users or organization settings. Staff:
            day-to-day operations across all enabled modules. Committee Member: access to
            PAC contribution voting only, no other module access. Read Only: can view all
            records across all modules, cannot create, edit, or delete.
          </Step>
        </Steps>
      </>
    ),

    'understanding-permissions': (
      <>
        <Intro>
          This article explains how role-based permissions work and how admins can customize them for individual users.
        </Intro>
        <Steps>
          <Step n={1} title="Understand default role permissions.">
            Each role comes with a set of default permissions. These cover over 50 individual
            keys organized by module and action type: view, create, edit, and delete. For
            most users, the default role permissions are all they need.
          </Step>
          <Step n={2} title="Override permissions for an individual user.">
            Go to Settings &gt; Users &gt; click the user &gt; click the Permissions tab.
            You will see all permission keys grouped by module. Each key shows the user
            current value and the default value for their role.
          </Step>
          <Step n={3} title="Change a specific permission.">
            Toggle any individual permission on or off. The change applies to this user only -
            it does not affect other users with the same role. An indicator marks which
            permissions have been customized from the role default.
          </Step>
          <Step n={4} title="Example: give delete access in one module.">
            You might give a Staff user delete access in the Volunteers module (to clean up
            duplicate event registrations) without giving them delete access in the Legislative
            module. Navigate to the Volunteers section of the permissions tab and enable the
            Delete permission. Leave the Legislative Delete permission at the role default (off).
          </Step>
          <Step n={5} title="Reset to role defaults.">
            If you want to revert all custom permissions for a user, click Reset to Role
            Defaults at the bottom of the permissions tab. This removes all customizations
            and restores the standard permissions for their role.
          </Step>
        </Steps>
        <Note>
          Only Admins can view or change the permissions tab. Managers can change user roles
          but cannot access individual permission overrides.
        </Note>
      </>
    ),

    'organization-settings': (
      <>
        <Intro>
          This article covers the organization-level settings that affect how GroundGame displays your brand across the platform.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Settings and open Organization.">
            Click Settings in the navigation, then select the Organization tab.
          </Step>
          <Step n={2} title="Update your organization name.">
            The organization name appears in outgoing emails, on branded signup pages, and
            in PDF report headers. Keep it short and recognizable.
          </Step>
          <Step n={3} title="Update contact information.">
            The contact email appears in system emails sent on behalf of your organization.
            Enter the address you want members and event registrants to reply to.
          </Step>
          <Step n={4} title="Upload your logo.">
            Click Upload Logo and select an image file. The logo appears on branded event
            signup pages and on PDF report exports. Use a square or horizontal logo in
            PNG format for best results.
          </Step>
          <Step n={5} title="Set your timezone.">
            All dates and times in the system display in your organization timezone. Set it
            to the timezone where your organization is based. This affects event times,
            visit log timestamps, and report date filters.
          </Step>
          <Step n={6} title="Save your changes.">
            Click Save. Changes take effect immediately across the platform.
          </Step>
        </Steps>
      </>
    ),

    'module-settings': (
      <>
        <Intro>
          This article explains how to access and configure per-module settings for each module your organization uses.
        </Intro>
        <Steps>
          <Step n={1} title="Go to Settings and open Modules.">
            Click Settings in the navigation, then select the Modules tab. Each module your
            organization has enabled appears as a collapsible settings panel.
          </Step>
          <Step n={2} title="Configure PAC module settings.">
            Expand the PAC panel. You can set the attorney notification email, configure
            approval levels (up to five), set dollar thresholds for each level, and configure
            tied-vote handling (auto-deny, revote, or escalate).
          </Step>
          <Step n={3} title="Configure Legislative module settings.">
            Expand the Legislative panel. You can add and manage the issues list used in
            visit logging, configure bill tracking preferences, and set any defaults for
            visit forms.
          </Step>
          <Step n={4} title="Configure Volunteer module settings.">
            Expand the Volunteers panel. You can set default check-in methods for new events,
            configure outreach email settings (sender name, reply-to address), and manage
            event type options.
          </Step>
          <Step n={5} title="Save each panel separately.">
            Each module panel has its own Save button. Changes to one module do not affect
            the others. Save each panel after making changes.
          </Step>
        </Steps>
        <Tip>
          Review module settings when you first set up GroundGame. Getting approval levels,
          attorney email, and issues list configured before staff start using the platform
          prevents gaps in your records from day one.
        </Tip>
      </>
    ),
  },
};

function getRelatedArticles(categorySlug: string, articleSlug: string) {
  const catIndex = categories.findIndex((c) => c.slug === categorySlug);
  if (catIndex === -1) return [];
  const category = categories[catIndex];
  const artIndex = category.articles.findIndex((a) => a.slug === articleSlug);
  if (artIndex === -1) return [];

  const after = category.articles.slice(artIndex + 1);

  if (after.length >= 2) {
    return after.slice(0, 3).map((a) => ({ category, article: a }));
  }

  const results = after.map((a) => ({ category, article: a }));
  const nextCat = categories[(catIndex + 1) % categories.length];
  const needed = Math.min(3 - results.length, nextCat.articles.length);
  for (let i = 0; i < needed; i++) {
    results.push({ category: nextCat, article: nextCat.articles[i] });
  }
  return results;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, slug } = await params;
  const article = getCategoryBySlug(categorySlug)?.articles.find((a) => a.slug === slug);
  return article ? { title: `${article.title} (Help)`, description: article.summary } : {};
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;

  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const article = category.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const catContent = CONTENT[categorySlug];
  if (!catContent) redirect('/support');
  const articleContent = catContent[slug];
  if (!articleContent) redirect('/support');

  const otherCategories = categories.filter((c) => c.slug !== categorySlug);
  const related = getRelatedArticles(categorySlug, slug);

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-[80px] pb-20">
      {/* Mobile pill nav */}
      <div
        className="md:hidden overflow-x-auto flex gap-2 pb-4 mb-6 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none' } as React.CSSProperties}
      >
        {category.articles.map((a) => (
          <Link
            key={a.slug}
            href={`/support/${category.slug}/${a.slug}`}
            className={[
              'flex-shrink-0 px-3 py-1.5 rounded-full text-[13px] whitespace-nowrap no-underline transition-colors',
              a.slug === slug
                ? 'bg-paper-2 text-text font-semibold'
                : 'text-text-2 hover:bg-paper-2',
            ].join(' ')}
          >
            {a.title}
          </Link>
        ))}
      </div>

      <div className="md:grid md:grid-cols-[220px_1fr] md:gap-12">
        {/* Sidebar */}
        <aside className="hidden md:block">
          <div className="sticky top-[80px]">
            <p className="text-[13px] font-bold text-text mb-3">
              {category.name}
            </p>
            <nav className="space-y-0.5 mb-6">
              {category.articles.map((a) => (
                <Link
                  key={a.slug}
                  href={`/support/${category.slug}/${a.slug}`}
                  className={[
                    'block px-2 py-1.5 rounded text-[13px] leading-[1.4] no-underline transition-colors',
                    a.slug === slug
                      ? 'bg-paper-2 text-text font-semibold'
                      : 'text-text-2 hover:bg-paper-2 hover:text-text',
                  ].join(' ')}
                >
                  {a.title}
                </Link>
              ))}
            </nav>

            <hr className="border-rule-2 mb-4" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-text-3 mb-2">
              Other topics
            </p>
            <nav className="space-y-0.5">
              {otherCategories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/support/${c.slug}/${c.articles[0].slug}`}
                  className="block px-2 py-1 text-[13px] text-text-3 no-underline hover:text-text-2 transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-[12px] text-text-3 mb-6" aria-label="Breadcrumb">
            <Link href="/support" className="no-underline hover:text-text-2 transition-colors">
              Support
            </Link>
            <span>/</span>
            <Link
              href={`/support/${category.slug}/${category.articles[0].slug}`}
              className="no-underline hover:text-text-2 transition-colors"
            >
              {category.name}
            </Link>
            <span>/</span>
            <span className="text-text-2">{article.title}</span>
          </nav>

          {/* Title */}
          <h1
            className="font-display font-light leading-[1.1] tracking-[-0.01em] text-text mb-8"
            style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}
          >
            {article.title}
          </h1>

          {/* Article body */}
          <div className="max-w-[640px]">
            {articleContent}
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="max-w-[640px] mt-14 pt-8 border-t border-rule-2">
              <p className="text-[12px] font-semibold uppercase tracking-[0.5px] text-text-3 mb-4">
                Related articles
              </p>
              <div className="space-y-2">
                {related.map(({ category: relCat, article: relArt }) => (
                  <Link
                    key={`${relCat.slug}/${relArt.slug}`}
                    href={`/support/${relCat.slug}/${relArt.slug}`}
                    className="block text-[14px] text-text-2 no-underline hover:text-text transition-colors"
                  >
                    {relCat.slug !== categorySlug && (
                      <span className="text-text-3 mr-1">{relCat.name} /</span>
                    )}
                    {relArt.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
