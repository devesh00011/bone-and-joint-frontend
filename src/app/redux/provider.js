"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";

// The server passes the lists in, so treatment and doctor text is present before any script runs.
export function ReduxProvider({ children, services, doctors }) {
  const [store] = useState(() => makeStore({ service: services, doctor: doctors }));
  return <Provider store={store}>{children}</Provider>;
}
