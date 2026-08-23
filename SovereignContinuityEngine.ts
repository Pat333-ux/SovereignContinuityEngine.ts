// Beast System 3.0 — Sovereign Continuity Engine
// Deep Identity Lineage Continuity, Stability Harmony, and Subsystem Propagation

import { EventBus } from "./eventbus-orchestration-layer_ebol-distributed-governance-router_beast3.0_core-module_v1.0.0";
import { IdentityContinuityEngine } from "./identity-continuity-engine_ice-persistent-lineage-governor_beast3.0_core-module_v1.0.0";
import { StabilityVectorEngine } from "./stability-vector-engine_sve-governance-balance-regulator_beast3.0_core-module_v1.0.0";
import { AuthorityChainEngine } from "./AuthorityChainEngine";
import { ConstitutionEngine } from "./ConstitutionEngine";

export type ContinuityPacket = {
  identityContinuity: number;
  stabilityContinuity: number;
  authorityContinuity: number;
  governanceContinuity: number;
  harmony: number;
  continuityScore: number;
  timestamp: number;
};

export class SovereignContinuityEngine {
  private authority: AuthorityChainEngine;
  private constitution: ConstitutionEngine;

  constructor(
    authority: AuthorityChainEngine,
    constitution: ConstitutionEngine
  ) {
    this.authority = authority;
    this.constitution = constitution;

    setInterval(() => this.computeAndBroadcast(), 1400);
  }

  computeAndBroadcast() {
    const identityContinuity = this.normalize(
      IdentityContinuityEngine.computeContinuityScore()
    );

    const stabilityContinuity = this.normalize(
      StabilityVectorEngine.compute({ continuity: 1 })
    );

    const authorityContinuity = this.normalize(
      this.computeAuthorityContinuity()
    );

    const governanceContinuity = this.normalize(
      this.computeGovernanceContinuity()
    );

    const harmony = this.computeHarmony({
      identityContinuity,
      stabilityContinuity,
      authorityContinuity,
      governanceContinuity,
    });

    const continuityScore = this.normalize(
      (identityContinuity +
        stabilityContinuity +
        authorityContinuity +
        governanceContinuity +
        harmony) /
        5
    );

    const packet: ContinuityPacket = {
      identityContinuity,
      stabilityContinuity,
      authorityContinuity,
      governanceContinuity,
      harmony,
      continuityScore,
      timestamp: Date.now(),
    };

    EventBus.publish("sovereign:continuity:update", packet);
    return packet;
  }

  computeAuthorityContinuity() {
    const conflicts = this.authority.detectConflicts();
    return conflicts.length === 0 ? 1 : 0.6;
  }

  computeGovernanceContinuity() {
    const rules = this.constitution.getActiveRules();
    return rules.length > 0 ? 1 : 0.7;
  }

  computeHarmony(values: Record<string, number>) {
    const arr = Object.values(values);
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const spread = max - min;
    return this.normalize(1 - spread);
  }

  normalize(value: number) {
    if (value < 0) return 0;
    if (value > 1) return 1;
    return value;
  }
}
