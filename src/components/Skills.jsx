import { motion } from 'framer-motion';
import { FaCodeBranch, FaBrain, FaCloud, FaServer, FaCogs } from 'react-icons/fa';
import './Skills.css';

export const skillCategories = [
  {
    category: "Generative AI & Agentic Systems",
    icon: <FaBrain />,
    skills: [
      "RAG Architectures",
      "Hybrid GraphRAG",
      "Multi-Agent Orchestration",
      "MCP / FastMCP",
      "LoRA / QLoRA (Unsloth)",
      "RLHF / DPO",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "Semantic Caching",
      "Prompt & Eval Engineering",
      "Zero-Trust AI Guardrails"
    ]
  },
  {
    category: "Model Optimization & Edge AI",
    icon: <FaCogs />,
    skills: [
      "TensorRT",
      "TensorRT-LLM",
      "vLLM / SGLang",
      "Llama.cpp",
      "PagedAttention & KV Caching",
      "Continuous Batching",
      "ONNX Runtime",
      "CUDA / cuDNN",
      "AWQ / GPTQ / INT4-FP16",
      "NVIDIA Jetson Orin / Xavier",
      "DeepStream SDK",
      "Triton Inference Server"
    ]
  },
  {
    category: "Computer Vision & Deep Learning",
    icon: <FaBrain />,
    skills: [
      "PyTorch 2.x",
      "Distributed Training (DDP/FSDP)",
      "YOLOv8 / v11",
      "YOLO-NAS",
      "Vision Transformers (ViT)",
      "Multimodal VLMs",
      "OpenCV",
      "Hugging Face Transformers",
      "Stable Diffusion",
      "OpenAI Whisper",
      "JAX"
    ]
  },
  {
    category: "Cloud, MLOps & Infrastructure",
    icon: <FaCloud />,
    skills: [
      "AWS (Lambda, S3, EC2, Inference)",
      "Docker",
      "Kubernetes (K8s)",
      "Kubeflow",
      "Ray (Serve/Train)",
      "MLflow",
      "Weights & Biases (W&B)",
      "Terraform",
      "CI/CD (GitHub Actions)",
      "Serverless Inference"
    ]
  },
  {
    category: "Data Engineering & Vector Databases",
    icon: <FaServer />,
    skills: [
      "Neo4j (Knowledge Graphs)",
      "PostgreSQL (CDC)",
      "MySQL",
      "Redis",
      "Milvus",
      "Qdrant",
      "Pinecone",
      "ChromaDB",
      "FAISS",
      "BGE Cross-Encoder Rerankers",
      "Apache Kafka",
      "Apache Spark",
      "IBM Docling",
      "MinIO"
    ]
  },
  {
    category: "Full-Stack & Systems Engineering",
    icon: <FaCodeBranch />,
    skills: [
      "Python (AsyncIO, Multiprocessing)",
      "FastAPI",
      "Pydantic v2",
      "PHP",
      "Laravel",
      "Vue.js",
      "React",
      "Next.js",
      "C++ (CUDA)",
      "gRPC",
      "Hexagonal Architecture",
      "REST APIs"
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Technical Skills & Expertise</h2>
        
        <div className="skills-layout">
          {skillCategories.map((group, groupIdx) => (
            <motion.div 
              key={groupIdx} 
              className="skill-category-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIdx * 0.1, duration: 0.5 }}
            >
              <div className="skill-category-header">
                <div className="skill-category-icon">{group.icon}</div>
                <h3 className="skill-category-title">{group.category}</h3>
              </div>
              <div className="skills-container">
                {group.skills.map((skill, index) => (
                  <motion.div 
                    key={index}
                    className="skill-badge"
                    whileHover={{ 
                      scale: 1.05, 
                      backgroundColor: 'rgba(0, 255, 204, 0.15)',
                      color: '#00ffcc',
                      borderColor: 'rgba(0, 255, 204, 0.4)'
                    }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
