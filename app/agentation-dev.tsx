"use client";

import { Agentation } from "agentation";

// 개발 중에만 마운트되는 주석/피드백 오버레이.
// production 빌드에서는 layout에서 렌더되지 않는다.
export default function AgentationDev() {
  return <Agentation />;
}
