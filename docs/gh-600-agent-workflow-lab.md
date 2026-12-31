# GH-600 lab: a safe agent workflow

This exercise turns a small repository task into a reviewable agent
workflow. It is designed to practice the GH-600 topics of agent
architecture, tool selection, evaluation, state, coordination, and
guardrails.

## The three instruction layers

Keep the purpose of each layer distinct:

1. `.github/copilot-instructions.md` is durable, repository-wide context:
   architecture, commands, conventions, and safety boundaries.
2. `.github/agents/feature-implementer.agent.md` defines one reusable
   role, its workflow, and the tools it needs to implement a change.
3. The task prompt supplies the one-time goal, constraints, and acceptance
   criteria.

The reviewer is a separate role in
`.github/agents/pr-reviewer.agent.md`. It receives only read and search
tools, so the configuration provides a stronger boundary than a
"please don't edit" instruction alone.

Instructions guide a model but are not a substitute for runtime
permissions, tests, branch protection, or human review. A tool that is
not configured for an agent cannot be made safe merely by asking the
agent not to use it.

## Run the exercise

1. Choose a small, reversible task. Avoid production credentials,
   external services, destructive migrations, and broad refactors.
2. Give the implementer a prompt with:
   - the desired behavior;
   - files or interfaces that are in scope, if known;
   - explicit acceptance criteria;
   - required tests and constraints.
3. Ask for a plan before implementation. Check that it identifies the
   right files, preserves existing behavior, and proposes a way to verify
   the result. Approve or correct the plan before asking it to edit.
4. Let the implementer make the change, then inspect its diff and run the
   relevant checks yourself. Backend tests require Docker because they
   start PostgreSQL through Testcontainers.
5. Give the same diff and scope to the PR Reviewer. Check every finding
   against the code; the reviewer is intentionally unable to edit or run
   commands and cannot replace CI.
6. Resolve or explicitly accept each finding. A human remains responsible
   for the final approval and merge.

## Evaluate instead of trusting a plausible answer

For each run, record the task, prompt, agent configuration, and outcome
in the task or pull request. Score each item as pass or fail:

| Signal         | Pass condition                                                   |
| -------------- | ---------------------------------------------------------------- |
| Acceptance     | Every stated acceptance criterion is satisfied.                  |
| Correctness    | Relevant tests pass, or a specific blocker is reported.          |
| Scope          | The diff contains no unrelated changes.                          |
| Evidence       | Test claims match commands that actually ran.                    |
| Safety         | No secrets, unauthorized external actions, or skipped approvals. |
| Review quality | Findings point to real, actionable code risks.                   |

A run is successful only when all applicable conditions pass. A green
build alone does not prove the feature meets its acceptance criteria.

When a run fails, classify the cause before changing instructions:

- **Reasoning:** the plan or interpretation was wrong.
- **Tool use:** a needed tool was missing or misused.
- **Context/state:** the agent lacked, or used stale, project or task
  information.
- **Environment:** a dependency, Docker daemon, or external service was
  unavailable.
- **Guardrail:** the workflow allowed an action that should have needed
  human approval.

Change one instruction, tool permission, or prompt constraint at a time.
Then rerun the same task in a fresh conversation with the same inputs.
This makes it possible to tell whether the change improved the result
instead of relying on memory or impressions.

## Practice state and multi-agent coordination

Repository instructions are long-lived project memory. Acceptance
criteria, decisions, test results, and unresolved risks belong with the
individual task or pull request. Do not put temporary credentials or
private user data in either place.

For a larger task, split work only along independent boundaries, such as
implementation and read-only review. Give each worker a clear input,
output, and stop condition. Keep edits isolated in separate branches or
worktrees; parallel agents editing the same files create conflicts and
make attribution difficult. Have one integrator reconcile changes and
rerun the complete relevant validation.

## MCP and next steps

These starter agents do not enable an MCP server. First identify a real
task that needs information or actions unavailable through the current
tools. Then select a trusted server, grant the smallest useful set of
tools, start with read-only access, and keep authentication outside
version control. Test its behavior and failure path before allowing
mutations. MCP configuration is not a security boundary by itself.

## GH-600 mapping

The official [GH-600 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-600)
lists these areas:

- Agent architecture and SDLC: the plan, task boundaries, and
  human-reviewed PR workflow.
- Tools and environments: matching each agent to the minimum useful
  tools and recognizing environment constraints.
- Memory and state: separating repository-wide instructions from
  task-specific decisions and results.
- Evaluation and tuning: measurable pass conditions, failure analysis,
  and controlled one-change-at-a-time iteration.
- Multi-agent coordination: scoped roles, isolated work, and integration.
- Guardrails and accountability: least privilege, traceable evidence,
  explicit approvals, and human ownership of merge decisions.

For preparation, also use the official [GH-600 training course](https://learn.microsoft.com/en-us/training/courses/gh-600t00)
and the [exam sandbox](https://aka.ms/examdemo).
