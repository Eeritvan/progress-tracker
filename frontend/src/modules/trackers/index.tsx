import { For } from "solid-js";
import TrackerData from "./data";
import { createForm } from "@tanstack/solid-form";
import { action, useAction } from "@solidjs/router";
import {
  newTracker,
  deleteTracker as deleteTrackerApi,
  completeTracker as completeTrackerApi,
  deleteTrackerCompletion as deleteTrackerCompletionApi,
} from "./api";
import type { UUID } from "node:crypto";

export const addTracker = action(async (body: any) => {
  return await newTracker(body)
}, 'trackers');

export const deleteTracker = action(async (id: UUID) => {
  return await deleteTrackerApi(id)
});

export const completeTracker = action(async (id: UUID) => {
  return await completeTrackerApi(id)
});

export const deleteTrackerCompletion = action(async (id: UUID) => {
  return await deleteTrackerCompletionApi(id)
});

const Trackers = () => {
  const today = `${Temporal.Now.plainDateISO()}T00:00:00Z`;

  const trackers = TrackerData();
  const addNew = useAction(addTracker)
  const deleteExisting = useAction(deleteTracker)
  const complete = useAction(completeTracker)
  const uncomplete = useAction(deleteTrackerCompletion)

  const form = createForm(() => ({
    defaultValues: {
      title: '',
      description: '',
    },
    onSubmit: async ({ value }) => {
      await addNew(value)
    },
  }))

  return (
    <div>
      trackers
      <form
        method="post"
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <form.Field
          name="title"
          children={(field) => (
            <input
              placeholder="title"
              name={field().name}
              value={field().state.value}
              onBlur={field().handleBlur}
              onInput={(e) => field().handleChange(e.target.value)}
            />
          )}
        />
        <form.Field
          name="description"
          children={(field) => (
            <input
              placeholder="desc"
              name={field().name}
              value={field().state.value}
              onBlur={field().handleBlur}
              onInput={(e) => field().handleChange(e.target.value)}
            />
          )}
        />
        <button>
          add new
        </button>
      </form>

      <li>
        <For each={trackers()}>
          {(tracker) => (
            <ul>
              {tracker.title}
              <button
                onClick={() => deleteExisting(tracker.id)}
              >
                - delete
              </button>

              {tracker.completedDays.includes(today)
                ? (
                  <button
                    onClick={() => uncomplete(tracker.id)}
                  >
                    - uncomplete
                  </button>
                ) : (
                  <button
                    onClick={() => complete(tracker.id)}
                  >
                    - complete
                  </button>
                )
              }
            </ul>
          )}
        </For>
      </li>
    </div>
  )
}

export default Trackers
