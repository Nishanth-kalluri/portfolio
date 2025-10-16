import { PrismaClient } from "@prisma/client";
import { calculateReadingTime } from "../src/lib/utils";

const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding...");

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Admin User",
      role: "admin",
    },
  });

  console.log("Created admin user:", admin);

  // Create sample blog posts
  const samplePosts = [
    {
      title: "Building Scalable Microservices with Node.js",
      slug: "scalable-microservices-nodejs",
      excerpt:
        "Learn how to build production-ready microservices using Node.js, Docker, and Kubernetes.",
      bodyMD: `# Building Scalable Microservices with Node.js

## Introduction

Microservices architecture has become the de facto standard for building scalable applications...

## Key Concepts

- Service isolation
- API Gateway patterns
- Database per service
- Event-driven communication

## Implementation

\`\`\`javascript
const express = require('express');
const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});
\`\`\`

## Conclusion

Microservices provide flexibility and scalability when implemented correctly.`,
      tags: ["Node.js", "Microservices", "Architecture", "Backend"],
      published: true,
      coverImage: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9",
    },
    {
      title: "Implementing RAG Systems with LangChain",
      slug: "rag-systems-langchain",
      excerpt:
        "A comprehensive guide to building Retrieval Augmented Generation systems using LangChain and vector databases.",
      bodyMD: `# Implementing RAG Systems with LangChain

## What is RAG?

Retrieval Augmented Generation combines the power of large language models with custom knowledge bases...

## Architecture

1. Document ingestion
2. Vector embeddings
3. Similarity search
4. LLM generation

## Code Example

\`\`\`python
from langchain.vectorstores import Pinecone
from langchain.embeddings.openai import OpenAIEmbeddings

vectorstore = Pinecone.from_documents(docs, embeddings)
\`\`\``,
      tags: ["AI", "LLM", "RAG", "Python", "LangChain"],
      published: true,
      coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    },
    {
      title: "PostgreSQL Performance Tuning Tips",
      slug: "postgres-performance-tuning",
      excerpt:
        "Essential tips and tricks for optimizing PostgreSQL database performance in production.",
      bodyMD: `# PostgreSQL Performance Tuning

## Index Optimization

Proper indexing is crucial for query performance...

## Query Planning

Use EXPLAIN ANALYZE to understand query execution...

## Connection Pooling

Always use connection pooling in production environments.`,
      tags: ["PostgreSQL", "Database", "Performance", "DevOps"],
      published: true,
      coverImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
    },
  ];

  for (const post of samplePosts) {
    const readingMinutes = calculateReadingTime(post.bodyMD);
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: { ...post, readingMinutes },
    });
  }

  console.log("Created sample blog posts");

  // Create sample projects
  const sampleProjects = [
    {
      name: "Distributed Task Queue System",
      slug: "distributed-task-queue",
      summary:
        "A scalable task queue system built with Redis, Bull, and Node.js for processing millions of jobs",
      bodyMD: `# Distributed Task Queue System

## Overview
Built a production-grade task queue system handling 5M+ jobs daily...

## Tech Stack
- Node.js
- Redis
- Bull Queue
- PostgreSQL
- Docker

## Impact
- 99.9% uptime
- <50ms avg latency
- Processes 5M+ jobs/day`,
      tags: ["Node.js", "Redis", "Distributed Systems", "Backend"],
      repoUrl: "https://github.com/Nishanth-kalluri/task-queue",
      featured: true,
      year: 2024,
      role: "Backend Engineer",
      images: [],
    },
    {
      name: "LLM Document Analyzer",
      slug: "llm-document-analyzer",
      summary:
        "AI-powered document analysis system using GPT-4 and vector embeddings for intelligent information extraction",
      bodyMD: `# LLM Document Analyzer

## Problem
Manual document review is time-consuming and error-prone...

## Solution
Built an AI system that:
- Extracts key information
- Summarizes documents
- Answers questions about content

## Results
- 80% faster processing
- 95% accuracy`,
      tags: ["Python", "LLM", "AI", "GPT-4", "LangChain"],
      repoUrl: "https://github.com/Nishanth-kalluri/doc-analyzer",
      liveUrl: "https://doc-analyzer-demo.vercel.app",
      featured: true,
      year: 2024,
      role: "AI/ML Engineer",
      images: [],
    },
    {
      name: "Real-time Analytics Dashboard",
      slug: "realtime-analytics-dashboard",
      summary:
        "High-performance analytics dashboard with WebSocket updates and interactive visualizations",
      bodyMD: `# Real-time Analytics Dashboard

Built with Next.js, WebSockets, and ClickHouse for real-time metrics...`,
      tags: ["Next.js", "WebSocket", "TypeScript", "Analytics"],
      repoUrl: "https://github.com/Nishanth-kalluri/analytics-dashboard",
      featured: true,
      year: 2023,
      role: "Full Stack Engineer",
      images: [],
    },
  ];

  for (const project of sampleProjects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: project,
    });
  }

  console.log("Created sample projects");

  // Create sample experience
  const sampleExperiences = [
    {
      company: "SpringWorks Therapeutics",
      role: "Software Engineer - LLM Infrastructure",
      startDate: new Date("2023-06-01"),
      endDate: new Date("2024-08-01"),
      location: "Remote",
      bullets: [
        "Built LLM infrastructure for drug discovery, reducing analysis time by 60%",
        "Implemented RAG system using LangChain and Pinecone for scientific literature",
        "Designed and deployed microservices architecture handling 1M+ API requests/day",
        "Led migration to Kubernetes, improving deployment frequency by 10x",
      ],
      stack: ["Python", "LangChain", "FastAPI", "PostgreSQL", "Kubernetes", "AWS"],
      order: 1,
    },
    {
      company: "Piramal Finance",
      role: "Backend Engineer",
      startDate: new Date("2021-07-01"),
      endDate: new Date("2023-05-01"),
      location: "Mumbai, India",
      bullets: [
        "Developed microservices for loan management system serving 500K+ users",
        "Optimized database queries reducing response time by 70%",
        "Implemented event-driven architecture using Kafka for real-time processing",
        "Built RESTful APIs with comprehensive test coverage (95%+)",
      ],
      stack: ["Node.js", "MongoDB", "Kafka", "Redis", "Docker", "AWS"],
      order: 2,
    },
    {
      company: "University of Connecticut",
      role: "MS in Data Science",
      startDate: new Date("2022-08-01"),
      endDate: new Date("2024-05-01"),
      location: "Storrs, CT",
      bullets: [
        "Focused on Machine Learning, Distributed Systems, and Data Engineering",
        "GPA: 3.8/4.0",
        "Research in NLP and Graph Neural Networks",
      ],
      stack: ["Python", "TensorFlow", "PyTorch", "Spark", "SQL"],
      order: 3,
    },
  ];

  for (const experience of sampleExperiences) {
    await prisma.experience.create({
      data: experience,
    });
  }

  console.log("Created sample experiences");

  console.log("Seeding finished.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
