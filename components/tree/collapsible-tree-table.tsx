"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

export interface TreeNodeBase {
  id: string | number;
  title: string;
  subtitle?: string;
  childCount: number;
}

export interface TreeColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  render: (node: T) => React.ReactNode;
}

export interface ChildResult<T> {
  data?: T[];
  isFetching: boolean;
  error?: unknown;
}

interface RowProps<T extends TreeNodeBase> {
  node: T;
  depth: number;
  columns: TreeColumn<T>[];
  firstHeader: string;
  defaultOpen?: boolean;
  autoExpandIds?: Array<string | number>;
  highlightIds?: Array<string | number>;
  resolveChildren: (node: T, enabled: boolean) => ChildResult<T>;
  onNodeClick?: (node: T, event?: React.MouseEvent) => void;
  renderTitle?: (node: T) => React.ReactNode;
}

function Spinner() {
  return (
    <span
      className="inline-block size-4 animate-spin rounded-full border-2 border-line border-t-brand-600"
      aria-label="Loading"
    />
  );
}

function TreeRow<T extends TreeNodeBase>({
  node,
  depth,
  columns,
  firstHeader,
  defaultOpen = false,
  autoExpandIds = [],
  highlightIds = [],
  resolveChildren,
  onNodeClick,
  renderTitle,
}: RowProps<T>) {
  const [open, setOpen] = useState(defaultOpen);
  const children = resolveChildren(node, open && node.childCount > 0);

  return (
    <>
      <tr className={`border-b border-line last:border-0 transition ${highlightIds.includes(node.id) ? "bg-red-100" : "hover:bg-brand-50/50"}`}>
                  <td className="px-4 py-3">
          <div
            className="flex items-center gap-1.5"
            style={{ paddingLeft: depth * 20 }}
          >
            {node.childCount > 0 ? (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-label={open ? "Collapse" : "Expand"}
                className="grid size-6 place-items-center rounded hover:bg-brand-50"
              >
                {children.isFetching ? (
                  <Spinner />
                ) : open ? (
                  <ChevronDown className="size-4" />
                ) : (
                  <ChevronRight className="size-4" />
                )}
              </button>
            ) : (
              <span className="size-6" />
            )}
            <div className="min-w-0">
              {renderTitle ? (
                renderTitle(node)
              ) : onNodeClick ? (
                <button
                  type="button"
                  onClick={(e) => onNodeClick?.(node, e)}
                  className="truncate font-medium text-brand-600 hover:underline text-left"
                >
                  {node.title}
                </button>
              ) : (
                <div className="truncate font-medium text-ink-900">{node.title}</div>
              )}
              {node.subtitle && (
                <div className="text-xs text-muted-foreground text-ink-500">
                  {node.subtitle}
                </div>
              )}
            </div>
          </div>
        </td>
        {columns.map((c) => (
          <td
            key={c.key}
            className={`px-4 py-3 ${c.align === "right" ? "text-right" : ""}`}
          >
            {c.render(node)}
          </td>
        ))}
      </tr>

      {open && children.error ? (
        <tr>
          <td
            colSpan={columns.length + 1}
            className="px-4 py-3 text-sm text-down"
            style={{ paddingLeft: (depth + 1) * 20 + 36 }}
          >
            Could not load this team:{" "}
            {(children.error as Error)?.message ?? String(children.error)}
          </td>
        </tr>
      ) : null}

      {open
        ? children.data?.map((child) => (
            <TreeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              columns={columns}
              firstHeader={firstHeader}
              defaultOpen={autoExpandIds.includes(child.id)}
              autoExpandIds={autoExpandIds}
              highlightIds={highlightIds}
              resolveChildren={resolveChildren}
              onNodeClick={onNodeClick}
              renderTitle={renderTitle}
            />
        ))
        : null}
    </>
  );
}

interface CollapsibleTreeTableProps<T extends TreeNodeBase> {
  rootNode: T;
  columns: TreeColumn<T>[];
  firstHeader?: string;
  defaultOpen?: boolean;
  autoExpandIds?: Array<string | number>;
  highlightIds?: Array<string | number>;
  resolveChildren: (node: T, enabled: boolean) => ChildResult<T>;
  onNodeClick?: (node: T, event?: React.MouseEvent) => void;
  renderTitle?: (node: T) => React.ReactNode;
}

export function CollapsibleTreeTable<T extends TreeNodeBase>({
  rootNode,
  columns,
  firstHeader = "Position",
  defaultOpen = true,
  autoExpandIds = [],
  highlightIds = [],
  resolveChildren,
  onNodeClick,
  renderTitle,
}: CollapsibleTreeTableProps<T>) {
  return (
    <div className="rounded-xl border border-line overflow-x-auto bg-white">
      <table className="w-full min-w-[1000px] text-sm">
        <thead>
          <tr className="text-sm font-medium text-ink-900 border-b border-line hover:bg-transparent">
            <th className="px-4 py-3 text-left">{firstHeader}</th>
            {columns.map((c) => (
              <th
                key={c.key}
                className={`px-4 py-3 ${c.align === "right" ? "text-right" : "text-left"}`}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <TreeRow
            node={rootNode}
            depth={0}
            columns={columns}
            firstHeader={firstHeader}
            defaultOpen={defaultOpen}
            autoExpandIds={autoExpandIds}
            highlightIds={highlightIds}
            resolveChildren={resolveChildren}
            onNodeClick={onNodeClick}
            renderTitle={renderTitle}
          />
        </tbody>
      </table>
    </div>
  );
}

export default CollapsibleTreeTable;
