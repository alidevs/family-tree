import { useCallback, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useFamilyTreeStore } from '@/store/familyTreeStore';
import PersonNode from './PersonNode';

const nodeTypes = {
  person: PersonNode,
};

interface FamilyTreeCanvasProps {
  onEditPerson: (id: string) => void;
  onAddRelationship: (source: string, target: string) => void;
}

export default function FamilyTreeCanvas({
  onEditPerson,
}: FamilyTreeCanvasProps) {
  const { people, relationships, updatePerson } = useFamilyTreeStore();

  // Convert people to nodes
  const initialNodes: Node[] = useMemo(
    () =>
      people.map((person) => ({
        id: person.id,
        type: 'person',
        position: person.position || { x: Math.random() * 500, y: Math.random() * 500 },
        data: {
          person,
          onEdit: onEditPerson,
        },
      })),
    [people, onEditPerson]
  );

  // Convert relationships to edges
  const initialEdges: Edge[] = useMemo(
    () =>
      relationships.map((rel) => ({
        id: rel.id,
        source: rel.source,
        target: rel.target,
        type: rel.type === 'parent' ? 'default' : 'straight',
        animated: rel.type === 'partner',
        markerEnd: rel.type === 'parent' ? {
          type: MarkerType.ArrowClosed,
        } : undefined,
        style: {
          stroke: rel.type === 'parent' ? '#000' : '#888',
          strokeWidth: 2,
        },
      })),
    [relationships]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes when people change
  useMemo(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  // Update edges when relationships change
  useMemo(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  // Handle node drag end - save position
  const handleNodeDragStop = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      updatePerson(node.id, { position: node.position });
    },
    [updatePerson]
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeDragStop={handleNodeDragStop}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}
