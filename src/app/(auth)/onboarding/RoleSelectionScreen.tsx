"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, Sparkles, Building2, HandHeart, ArrowRight, Check, Loader2 } from "lucide-react";
import Logo from "@/components/shared/Logo";
import { confirmOnboardingRole } from "@/lib/actions/auth";

type RoleOption = {
    role: "Mentee" | "Mentor" | "CorporatePartner" | "NGO";
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    name: string;
    tagline: string;
    description: string;
    benefits: string[];
    badge: { label: string; tone: "success" | "warning" };
};

const ROLES: RoleOption[] = [
    {
        role: "Mentee",
        icon: GraduationCap,
        name: "Mentee",
        tagline: "Athletes & young professionals",
        description: "AI-matched mentorship, structured community engagement, and resources to compound your growth.",
        benefits: [
            "Professional mentorship matching",
            "Resource library & clinics",
            "AI-powered growth profile",
            "Verified community give-back",
        ],
        badge: { label: "Instant access", tone: "success" },
    },
    {
        role: "Mentor",
        icon: Sparkles,
        name: "Mentor",
        tagline: "Experienced professionals",
        description: "Share expertise in focused, time-boxed sessions. Access founder circles and strategic networks.",
        benefits: [
            "Guide one focused hour per month",
            "Strategic network access",
            "Impact tracking dashboard",
            "Exclusive founder circles",
        ],
        badge: { label: "Approval required", tone: "warning" },
    },
    {
        role: "CorporatePartner",
        icon: Building2,
        name: "Corporate Partner",
        tagline: "Businesses & funders",
        description: "Integrate CSR impact, sponsor talent pipelines, and report on measurable climate action.",
        benefits: [
            "CSR impact integration",
            "Talent pipeline visibility",
            "Quarterly Looker Studio reports",
            "Aggregated trees-alive metrics",
        ],
        badge: { label: "Approval required", tone: "warning" },
    },
    {
        role: "NGO",
        icon: HandHeart,
        name: "NGO Partner",
        tagline: "Non-profit & community organisations",
        description: "Collaborate on field programmes, share resources, and amplify community impact alongside the verified network.",
        benefits: [
            "Joint programme delivery",
            "Shared field & training resources",
            "Community amplification",
            "M&E reporting access",
        ],
        badge: { label: "Approval required", tone: "warning" },
    },
];

export default function RoleSelectionScreen({
    userName = "there",
    currentRole = "Mentee",
}: {
    userName?: string;
    currentRole?: string;
}) {
    const router = useRouter();
    const [selectedRole, setSelectedRole] = useState<"Mentee" | "Mentor" | "CorporatePartner" | "NGO">(
        (currentRole as any) || "Mentee"
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleConfirm = async () => {
        setIsSubmitting(true);
        setError(null);
        try {
            const res = await confirmOnboardingRole(selectedRole);
            if (res.success && res.redirectTo) {
                router.push(res.redirectTo);
            } else {
                setError(res.error || "Failed to confirm role");
                setIsSubmitting(false);
            }
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred");
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <header className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Logo size="md" />
                    <span className="text-eyebrow text-foreground-muted">Onboarding · Role selection</span>
                </div>
            </header>

            <main className="flex-1 mx-auto w-full max-w-6xl px-6 lg:px-8 py-12 lg:py-16">
                <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
                    <p className="text-eyebrow" style={{ color: "var(--brand-green)" }}>
                        Welcome, {userName}
                    </p>
                    <h1 className="text-display-sm sm:text-display-md text-foreground">
                        Confirm your platform role
                    </h1>
                    <p className="text-body-lg text-foreground-muted">
                        Select how you will participate in the Jenga365 ecosystem. Your choice tailors your onboarding pathway, compliance requirements, and dashboard workspace.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {ROLES.map((r) => {
                        const Icon = r.icon;
                        const isSelected = selectedRole === r.role;
                        return (
                            <button
                                key={r.role}
                                type="button"
                                onClick={() => setSelectedRole(r.role)}
                                className={`text-left group flex flex-col rounded-md border p-6 lg:p-8 transition-all ${
                                    isSelected
                                        ? "border-[color:var(--brand-green)] ring-2 ring-[color:var(--brand-green)] bg-[var(--surface-1)]"
                                        : "border-border bg-background hover:border-[color:var(--border-strong,#D4D4D8)]"
                                }`}
                                style={{ boxShadow: "var(--shadow-sm)" }}
                            >
                                <div className="flex items-start justify-between w-full">
                                    <div
                                        className="inline-flex h-10 w-10 items-center justify-center rounded-md"
                                        style={{ background: isSelected ? "var(--brand-green-soft)" : "var(--surface-2)" }}
                                    >
                                        <Icon className="h-5 w-5" style={{ color: isSelected ? "var(--brand-green)" : "inherit" }} />
                                    </div>
                                    <span
                                        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-label font-medium"
                                        style={
                                            r.badge.tone === "success"
                                                ? { background: "var(--brand-green-soft)", color: "var(--brand-green)" }
                                                : { background: "color-mix(in srgb, var(--warning) 12%, transparent)", color: "var(--warning)" }
                                        }
                                    >
                                        {r.badge.label}
                                    </span>
                                </div>

                                <div className="mt-5 space-y-1">
                                    <h3 className="text-headline text-foreground">{r.name}</h3>
                                    <p className="text-body-sm text-foreground-muted">{r.tagline}</p>
                                </div>

                                <p className="mt-3 text-body-sm text-foreground-muted flex-1">{r.description}</p>

                                <ul className="mt-5 space-y-2 w-full">
                                    {r.benefits.map((b) => (
                                        <li key={b} className="flex gap-2 items-start text-body-sm text-foreground-muted">
                                            <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--brand-green)" }} />
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between w-full text-label font-medium">
                                    <span style={{ color: isSelected ? "var(--brand-green)" : "var(--foreground-muted)" }}>
                                        {isSelected ? "Selected" : "Select role"}
                                    </span>
                                    <span
                                        className={`inline-flex h-5 w-5 rounded-full border items-center justify-center ${
                                            isSelected ? "border-[color:var(--brand-green)] bg-[color:var(--brand-green)] text-white" : "border-border"
                                        }`}
                                    >
                                        {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {error && (
                    <div className="mt-6 max-w-md mx-auto p-3 text-center text-body-sm text-[var(--brand-red)] rounded border border-[color:var(--brand-red)]/20 bg-[var(--brand-red)]/5">
                        {error}
                    </div>
                )}

                <div className="mt-10 max-w-md mx-auto text-center">
                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={isSubmitting}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md text-label font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                        style={{ background: "var(--brand-green)" }}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Confirming role…</span>
                            </>
                        ) : (
                            <>
                                <span>Continue as {ROLES.find((r) => r.role === selectedRole)?.name ?? "Selected Role"}</span>
                                <ArrowRight className="h-4 w-4" />
                            </>
                        )}
                    </button>
                </div>
            </main>
        </div>
    );
}
