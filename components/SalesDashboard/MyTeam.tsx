"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import orgTreeJson from "@/config/OrgTree.json";
import {
  CollapsibleTreeTable,
  type TreeNodeBase,
  type TreeColumn,
  type ChildResult,
} from "@/components/tree/collapsible-tree-table";

interface MyTeamRow {
  segment: string;
  tier: string;
  location: string;
  prevMonth: string;
  curMonth: string;
  targetNov: string;
  fy: string;
  targetFy: string;
  mnAchvd: string;
  fyAchvd: string;
  children?: MyTeamRow[];
}

interface MyTeamProps {
  team?: MyTeamRow[];
}

interface TeamNode extends TreeNodeBase {
  segment: string;
  tier: string;
  location: string;
  prevMonth: string;
  curMonth: string;
  targetNov: string;
  fy: string;
  targetFy: string;
  mnAchvd: string;
  fyAchvd: string;
  children?: TeamNode[];
}

function toNode(row: MyTeamRow): TeamNode {
  const kids = row.children?.map(toNode);
  return {
    id: row.segment,
    title: row.segment,
    subtitle: row.tier,
    childCount: kids?.length ?? 0,
    segment: row.segment,
    tier: row.tier,
    location: row.location,
    prevMonth: row.prevMonth,
    curMonth: row.curMonth,
    targetNov: row.targetNov,
    fy: row.fy,
    targetFy: row.targetFy,
    mnAchvd: row.mnAchvd,
    fyAchvd: row.fyAchvd,
    children: kids,
  };
}

const columns: TreeColumn<TeamNode>[] = [
  {
    key: "prevMonth",
    header: "Prev Month",
    align: "right",
    render: (n) => <span className="text-ink-500">{n.prevMonth ?? "—"}</span>,
  },
  {
    key: "curMonth",
    header: "Cur Month",
    align: "right",
    render: (n) => (
      <span className="font-semibold text-ink-900">{n.curMonth ?? "—"}</span>
    ),
  },
  {
    key: "targetNov",
    header: "Target (NOV)",
    align: "right",
    render: (n) => <span className="text-ink-500">{n.targetNov ?? "—"}</span>,
  },
  {
    key: "fy",
    header: "FY",
    align: "right",
    render: (n) => <span className="text-ink-500">{n.fy ?? "—"}</span>,
  },
  {
    key: "targetFy",
    header: "Target FY",
    align: "right",
    render: (n) => <span className="text-ink-500">{n.targetFy ?? "—"}</span>,
  },
  {
    key: "location",
    header: "Location",
    align: "left",
    render: (n) => <span className="text-ink-500">{n.location ?? "—"}</span>,
  },
  {
    key: "mnAchvd",
    header: "Mn Achvd.",
    align: "right",
    render: (n) => (
      <span className="inline-flex rounded-lg bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-600">
        {n.mnAchvd ?? "—"}
      </span>
    ),
  },
  {
    key: "fyAchvd",
    header: "FY Achvd.",
    align: "right",
    render: (n) => (
      <span className="inline-flex rounded-lg bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-600">
        {n.fyAchvd ?? "—"}
      </span>
    ),
  },
];

function UsernameMenu({
  title,
  onChoose,
}: {
  title: string;
  onChoose: (option: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  const toggle = () => {
    if (!open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPos({
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }
    setOpen((o) => !o);
  };

  useEffect(() => {
    if (!open) return;
    const close = (ev: MouseEvent) => {
      const target = ev.target as Node | null;
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target))
        return;
      setOpen(false);
    };
    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        className="truncate font-medium text-brand-600 hover:underline text-left"
      >
        {title}
      </button>
      {open &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "absolute",
              top: pos.top,
              left: pos.left,
              transform: "translateY(-100%)",
              marginBottom: 8,
              zIndex: 9999,
            }}
            className="min-w-[160px] rounded-lg border border-line bg-white py-1 shadow-lg"
          >
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onChoose("View info");
              }}
              className="block w-full px-4 py-2 text-left text-sm text-ink-900 hover:bg-brand-50"
            >
              View info
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onChoose("Switch profile");
              }}
              className="block w-full px-4 py-2 text-left text-sm text-ink-900 hover:bg-brand-50"
            >
              Switch profile
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}

export default function MyTeam({ team = [] }: MyTeamProps) {
  const [toast, setToast] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const baseRoot: TeamNode = toNode(orgTreeJson as unknown as MyTeamRow);
  const autoExpandIds: Array<string | number> = [];
  const highlightIds: Array<string | number> = [];

  const filterNode = (node: TeamNode, q: string): TeamNode | null => {
    if (!q.trim()) return node;
    const lower = q.trim().toLowerCase();
    const matches =
      node.segment.toLowerCase().includes(lower) ||
      node.location.toLowerCase().includes(lower);
    const filteredChildren = (node.children ?? [])
      .map((c) => filterNode(c, q))
      .filter((c): c is TeamNode => c !== null);
    // Prefer the deepest matching row (e.g. Lucknow Territory over its
    // parent region, which also has Lucknow as its location).
    if (filteredChildren.length > 0) {
      autoExpandIds.push(node.id);
      return {
        ...node,
        children: filteredChildren,
        childCount: filteredChildren.length,
      };
    }
    if (matches) {
      highlightIds.push(node.id);
      return { ...node, children: [], childCount: 0 };
    }
    return null;
  };

  const filtered: TeamNode | null = filterNode(baseRoot, query);

  const chooseOption = (option: string) => {
    setToast(`${option} is Coming`);
    window.setTimeout(() => setToast(null), 3000);
  };

  const renderTitle = (node: TeamNode) => (
    <UsernameMenu title={node.title} onChoose={chooseOption} />
  );

  const resolveChildren = (
    node: TeamNode,
    enabled: boolean,
  ): ChildResult<TeamNode> => {
    if (!enabled) return { data: undefined, isFetching: false };
    return { data: node.children ?? [], isFetching: false, error: undefined };
  };
  return (
    <section className="rounded-2xl transition">
      <div className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users by name..."
            className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          />
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            style={{ cursor: "pointer" }}
            className="grid size-10 shrink-0 place-items-center cursor-pointer rounded-lg bg-red-200 text-black transition-colors duration-300 hover:bg-red-300"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
      {filtered ? (
        <CollapsibleTreeTable<TeamNode>
          key={query}
          rootNode={filtered}
          firstHeader="Team / Segment"
          columns={columns}
          defaultOpen={query.trim() !== "" && filtered.childCount > 0}
          autoExpandIds={autoExpandIds}
          highlightIds={highlightIds}
          resolveChildren={resolveChildren}
          renderTitle={renderTitle}
        />
      ) : (
        <div className="py-6 text-center text-sm text-ink-500">
          No users found.
        </div>
      )}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-lg bg-ink-900 text-white px-4 py-2 text-sm shadow-lg">
          {toast}
        </div>
      )}
    </section>
  );
}
