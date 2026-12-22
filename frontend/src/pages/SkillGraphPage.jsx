import { useMemo, useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import StatusBadge from '../components/common/StatusBadge';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import Loader from '../components/common/Loader';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { STATUS_COLORS } from '../data/skillGraphMockData';

const STATUS_FILTERS = [
  'All',
  'Verified',
  'Partially Verified',
  'Unverified',
  'Self-Reported',
  'Missing',
];

function SkillNode({ data, selected }) {
  const palette = STATUS_COLORS[data.status] || STATUS_COLORS.Unverified;

  return (
    <div
      className={`w-52 rounded-xl border bg-white p-3 shadow-xs transition-shadow ${
        selected ? 'ring-2 ring-[#4F46E5]' : ''
      }`}
      style={{ borderColor: palette.border }}
    >
      <Handle type="target" position={Position.Left} className="!bg-zinc-400" />
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <p className="text-[13px] font-semibold text-[#111827] leading-tight">{data.label}</p>
        {data.score > 0 && (
          <span className="font-mono text-[11px] font-medium text-[#52525B] tabular-nums shrink-0">
            {data.score}%
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] text-[#52525B]">{data.category}</span>
        <span
          className="px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap"
          style={{ backgroundColor: palette.bg, color: palette.text }}
        >
          {data.status}
        </span>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-zinc-400" />
    </div>
  );
}

export default function SkillGraphPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [notice, setNotice] = useState('');

  const fetchGraph = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const data = await api.get('/skills/graph');
      const nextNodes = Array.isArray(data?.nodes) ? data.nodes : [];
      const nextEdges = Array.isArray(data?.edges) ? data.edges : [];
      setNodes(nextNodes);
      setEdges(nextEdges);
      setSelectedNodeId((prev) => {
        if (prev && nextNodes.some((n) => n.id === prev)) return prev;
        return nextNodes.length > 0 ? nextNodes[0].id : null;
      });
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      if (err.status === 0) {
        setErrorMsg('Unable to reach the backend server. Please verify it is running and retry.');
      } else {
        setErrorMsg('Failed to load your Skill Graph. Please try again.');
      }
      setNodes([]);
      setEdges([]);
      setSelectedNodeId(null);
    } finally {
      setIsLoading(false);
    }
  }, [logout, navigate]);

  useEffect(() => {
    fetchGraph();
  }, [fetchGraph]);

  const nodeTypes = useMemo(() => ({ skillNode: SkillNode }), []);

  const filteredNodes = useMemo(() => {
    return nodes.filter((node) => {
      const matchesStatus =
        statusFilter === 'All' || node.data?.status === statusFilter;
      const matchesSearch = (node.data?.label || '')
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [nodes, search, statusFilter]);

  const filteredNodeIds = useMemo(
    () => new Set(filteredNodes.map((n) => n.id)),
    [filteredNodes]
  );

  const filteredEdges = useMemo(() => {
    return edges.filter(
      (e) => filteredNodeIds.has(e.source) && filteredNodeIds.has(e.target)
    );
  }, [edges, filteredNodeIds]);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  const onNodeClick = useCallback((_, node) => {
    setSelectedNodeId(node.id);
  }, []);

  const relatedSkills = useMemo(() => {
    if (!selectedNode) return [];
    const connectedIds = new Set();
    edges.forEach((e) => {
      if (e.source === selectedNode.id) connectedIds.add(e.target);
      if (e.target === selectedNode.id) connectedIds.add(e.source);
    });
    return nodes
      .filter((n) => connectedIds.has(n.id))
      .map((n) => n.data?.label)
      .filter(Boolean);
  }, [edges, nodes, selectedNode]);

  return (
    <MainLayout>
      <div className="flex flex-col gap-4">
        {notice && (
          <div className="flex items-center justify-between gap-4 p-3 rounded-lg bg-[#EEF2FF] border border-[#4F46E5]/30 text-[13px] text-[#312E81]">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice('')}
              aria-label="Dismiss notice"
              className="text-[#312E81] hover:opacity-70 cursor-pointer font-medium"
            >
              &times;
            </button>
          </div>
        )}

        {/* Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
              Skill &amp; Claim Graph
            </h1>
            <p className="text-[14px] text-[#52525B]">
              Edges represent skill relationships only — each skill requires its own assessment
              evidence to become Verified.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setSearch('');
              setStatusFilter('All');
            }}
          >
            Reset Filters
          </Button>
        </section>

        {/* Controls Toolbar */}
        <Card padding="p-3" className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex items-center w-full sm:w-56">
            <span
              className="material-symbols-outlined text-[16px] text-[#71717A] absolute left-2.5 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              aria-label="Filter graph nodes"
              placeholder="Filter skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#E4E4E7] bg-[#F8F8FA] text-[13px] text-[#111827] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by verification status"
            className="flex flex-wrap items-center gap-1.5"
          >
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#18181B] text-white'
                    : 'bg-white border border-[#E4E4E7] text-[#52525B] hover:text-[#111827]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </Card>

        {isLoading ? (
          <Card className="min-h-[320px] flex items-center justify-center">
            <Loader label="Loading your Skill Graph..." />
          </Card>
        ) : errorMsg ? (
          <Card className="min-h-[320px] flex items-center justify-center">
            <ErrorState
              title="Could not load Skill Graph"
              message={errorMsg}
              onRetry={fetchGraph}
            />
          </Card>
        ) : nodes.length === 0 ? (
          <Card className="min-h-[320px] flex items-center justify-center">
            <EmptyState
              title="No skills in your Skill Graph yet."
              description="Upload and parse a resume to start building your skill profile."
              actionLabel="Go to Resume Analysis"
              onAction={() => navigate('/resumes')}
            />
          </Card>
        ) : (
          /* Graph Canvas + Node Inspector */
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="bg-[#F8F8FA] border border-[#E4E4E7] rounded-xl overflow-hidden min-h-[480px] h-[520px]">
                {filteredNodes.length === 0 ? (
                  <div className="h-full flex items-center justify-center p-6">
                    <EmptyState
                      title="No matching skills"
                      description="Try clearing your search term or selecting a different verification status."
                      actionLabel="Reset Filters"
                      onAction={() => {
                        setSearch('');
                        setStatusFilter('All');
                      }}
                    />
                  </div>
                ) : (
                  <ReactFlow
                    nodes={filteredNodes}
                    edges={filteredEdges}
                    nodeTypes={nodeTypes}
                    onNodeClick={onNodeClick}
                    fitView
                    proOptions={{ hideAttribution: true }}
                  >
                    <Background color="#D4D4D8" gap={20} size={1} />
                    <Controls />
                    <MiniMap
                      nodeColor={(n) =>
                        STATUS_COLORS[n.data?.status]?.border || '#71717A'
                      }
                    />
                  </ReactFlow>
                )}
              </div>

              {/* Status Legend */}
              <div
                aria-label="Verification status legend"
                className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-3 py-2 bg-white border border-[#E4E4E7] rounded-lg text-[11px] font-medium text-[#52525B]"
              >
                {Object.entries(STATUS_COLORS).map(([status, palette]) => (
                  <span key={status} className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: palette.border }}
                      aria-hidden="true"
                    />
                    <span>{status}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Node Details Panel */}
            <Card className="lg:col-span-4 flex flex-col gap-4">
              {selectedNode ? (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                        {selectedNode.data?.category || 'Uncategorized'}
                      </p>
                      <h2 className="font-headline text-[18px] font-semibold text-[#111827] mt-0.5">
                        {selectedNode.data?.label}
                      </h2>
                    </div>
                    <StatusBadge status={selectedNode.data?.status} />
                  </div>

                  <div className="p-3 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#52525B]">
                      Evidence Records
                    </span>
                    <span className="font-mono text-[15px] font-semibold text-[#111827] tabular-nums">
                      {selectedNode.data?.evidence_count ?? 0}
                    </span>
                  </div>

                  {selectedNode.data?.description && (
                    <div>
                      <h3 className="text-[12px] font-medium text-[#111827] mb-1">Description</h3>
                      <p className="text-[13px] text-[#52525B]">
                        {selectedNode.data.description}
                      </p>
                    </div>
                  )}

                  <div>
                    <h3 className="text-[12px] font-medium text-[#111827] mb-1">Evidence</h3>
                    <p className="text-[13px] text-[#52525B]">
                      {typeof selectedNode.data?.evidence === 'string'
                        ? selectedNode.data.evidence
                        : 'No evidence recorded yet'}
                    </p>
                  </div>

                  {relatedSkills.length > 0 && (
                    <div>
                      <h3 className="text-[12px] font-medium text-[#111827] mb-1.5">
                        Related Skills
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedSkills.map((rel) => (
                          <span
                            key={rel}
                            className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] text-[11px] font-medium"
                          >
                            {rel}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-auto pt-3 border-t border-[#E4E4E7]">
                    <Button
                      className="w-full"
                      onClick={() => navigate('/interview')}
                    >
                      Prove This Skill
                    </Button>
                  </div>
                </>
              ) : (
                <EmptyState
                  title="Select a skill node"
                  description="Click any node in the graph to inspect its verification status and evidence."
                />
              )}
            </Card>
          </section>
        )}
      </div>
    </MainLayout>
  );
}
