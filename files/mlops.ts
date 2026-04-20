import { Roadmap } from '@/types/roadmap';

export const mlopsRoadmap: Roadmap = {
  slug: 'mlops',
  title: 'MLOps Engineer Roadmap',
  description: 'A comprehensive path to becoming a modern MLOps Engineer.',
  type: 'career',
  introduction: {
    whatIs: "MLOps (Machine Learning Operations) is a set of practices that aims to deploy and maintain machine learning models in production reliably and efficiently.",
    whyNeeded: "Moving a model from a notebook to a production environment involves complex challenges like data drift, model versioning, and scalable serving. MLOps provides the automation and monitoring needed to handle these at scale.",
    technologies: ["Docker & Kubernetes", "GitHub Actions", "MLflow", "Evidently", "Feast", "Terraform", "Airflow", "Prometheus"],
    introStatement: "Master the bridge between data science and platform engineering. This roadmap covers the entire lifecycle from experimental tracking to high-scale production serving.",
    questionTitle: "MLOps"
  },
  seo: {
    title: 'MLOps Engineer Roadmap – Beginner to Job-Ready | Coders.sh',
    description: 'A clear MLOps roadmap covering CI/CD, model deployment, monitoring, cloud, and real-world production workflows.',
    keywords: [
      'MLOps roadmap',
      'MLOps engineer',
      'machine learning operations',
      'ML production',
      'MLOps career',
      'model deployment',
      'CI/CD ML',
      'ML monitoring',
      'MLflow Kubernetes',
      'ML pipelines',
    ],
    timeRequired: 'P12W',
    educationalLevel: 'Beginner to Advanced',
    dateModified: '2026-02-17',
    coursePrerequisites: [{ name: 'Python', roadmapSlug: 'python' }],
    faqs: [
      {
        question: 'What is MLOps?',
        answer: 'MLOps (Machine Learning Operations) is a set of practices and tools that help teams deploy, manage, and scale machine learning models reliably in production. It sits at the intersection of machine learning, DevOps, and data engineering. MLOps focuses on automating the entire ML lifecycle—from data ingestion and training to testing, deployment, monitoring, and retraining. Without MLOps, models often fail after deployment due to data drift, infrastructure issues, or lack of reproducibility. MLOps brings versioning, CI/CD, observability, and governance to ML systems, making them production-ready rather than just experimental.'
      },
      {
        question: 'How long does the MLOps roadmap take?',
        answer: 'This MLOps roadmap is a structured 12-step journey that starts with ML lifecycle fundamentals and gradually moves into production-grade systems. It covers Docker, Kubernetes, CI/CD, experiment tracking, pipelines, model serving, monitoring, and governance. Most learners complete the roadmap in about 4–6 months with consistent practice. If you are already familiar with DevOps or cloud platforms, you may move faster. The timeline depends less on theory and more on hands-on implementation, debugging pipelines, and deploying real models.'
      },
      {
        question: 'What will I learn in the MLOps roadmap?',
        answer: 'You will learn how to design, build, deploy, and operate end-to-end ML systems. Topics include MLOps principles, environment setup, containerization with Docker, orchestration with Kubernetes, CI/CD using GitHub Actions, testing and validation, infrastructure as code with Terraform, and cloud ML platforms. You will also work with experiment tracking tools like MLflow and W&B, pipeline orchestration using Airflow and Kubeflow, feature stores, DVC for data versioning, model packaging, serving with TorchServe and Triton, LLM and GenAI operations, drift detection, monitoring, governance, and ML security best practices.'
      },
      {
        question: 'Do I need ML experience for MLOps?',
        answer: 'Yes. MLOps is not a beginner-friendly entry point into machine learning. You should understand ML fundamentals such as training workflows, evaluation metrics, overfitting, and data preprocessing before focusing on deployment and automation. MLOps engineers are expected to debug model failures, analyze performance drops, and collaborate closely with data scientists. This roadmap assumes you already know basic ML concepts and want to specialize in making ML systems reliable, scalable, and production-ready.'
      },
      {
        question: 'What is the best way to learn MLOps?',
        answer: 'The best way to learn MLOps is by building real systems, not just reading documentation. Follow the roadmap step by step, complete the preparation tasks, and create a small end-to-end ML pipeline that includes training, experiment tracking, deployment, and monitoring. Focus on understanding why things break and how to fix them. Use the provided learning links to dive deeper when needed, but prioritize hands-on projects. In MLOps, practical experience matters far more than certificates.'
      },
      {
        question: 'Is MLOps more about DevOps or Machine Learning?',
        answer: 'MLOps is closer to DevOps in daily work but requires strong ML understanding. You will spend significant time on infrastructure, automation, monitoring, and reliability—similar to platform or DevOps engineering. However, unlike traditional DevOps, you must also understand model behavior, data quality, drift, and retraining strategies. Successful MLOps engineers can speak both languages: they understand ML workflows and also know how to operate them at scale.'
      },
      {
        question: 'What kind of projects should I build for MLOps?',
        answer: 'Good MLOps projects focus on the full lifecycle rather than model accuracy alone. Examples include building a training pipeline with experiment tracking, deploying a model behind an API, setting up CI/CD for model updates, monitoring prediction drift, and triggering retraining. LLM-based pipelines, batch inference systems, and real-time recommendation services are also strong portfolio projects. The key is to demonstrate reliability, automation, and observability.'
      },
      {
        question: 'What roles use MLOps skills?',
        answer: 'MLOps skills are used by MLOps Engineers, ML Platform Engineers, Applied ML Engineers, and sometimes Senior Data Engineers. These roles focus on scaling ML systems, enabling data scientists, and maintaining production ML infrastructure. As companies adopt AI more deeply, MLOps has become a critical specialization rather than an optional skill.'
      },
    ]
  },
  sections: [
    // =========================================================================
    // PHASE 1: FOUNDATIONS (Weeks 1-4)
    // =========================================================================
    {
      "section": 1,
      "title": "MLOps Foundations",
      "description": "MLOps (Machine Learning Operations) applies DevOps principles—automation, versioning, CI/CD—to the machine learning lifecycle. This section introduces you to the core concepts: what MLOps is, why it is essential for production ML, and the full ML lifecycle from design to deployment and monitoring. You will also set up a professional development environment with Linux basics, Python tooling, and version control. By the end, you will understand the unique challenges of moving models from notebooks to reliable, scalable production systems, and you will have a solid foundation for the rest of the roadmap.",
      "topics": [
        {
          "title": "Introduction to MLOps",
          "description": "MLOps bridges the gap between data science and platform engineering. It addresses the challenges of moving models from notebooks to production: reproducibility, versioning, automation, and monitoring. This topic covers the definition of MLOps, why traditional DevOps practices are insufficient for ML, and the full machine learning lifecycle. You will learn why 'it works in a notebook' is not enough for production and how MLOps enables reliable, scalable, and maintainable ML systems. By the end, you will have a clear understanding of the principles that guide MLOps and the stages of the ML lifecycle.",
          "preparationIntro": {
            "intro": "MLOps bridges data science and platform engineering. It applies DevOps practices—automation, versioning, CI/CD—to the ML lifecycle so models can be deployed and maintained reliably at scale.",
            "points": [
              "Understand why \"it works in a notebook\" is not enough for production.",
              "Learn the ML lifecycle: design, development, and operations.",
              "See how MLOps differs from traditional DevOps."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read the MLOps guide and summarize its principles",
              "description": "Open the ml-ops.org website and read the introductory sections. Focus on the core principles: versioning of data and models, reproducibility of experiments, automation of training and deployment pipelines, and continuous monitoring. Write a short summary (three to five bullet points) explaining what MLOps is and why it matters. This exercise ensures you internalize the high‑level concepts before diving into technical tools. After reading, you should be able to explain the difference between MLOps and traditional DevOps, and list at least three challenges that MLOps addresses.",
              "whatToSearch": "what is mlops principles versioning automation",
              "resources": [
                {
                  "title": "MLOps Guide",
                  "url": "https://ml-ops.org/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Analyze the Hidden Technical Debt paper",
              "description": "Download and read the paper 'Hidden Technical Debt in Machine Learning Systems' (Sculley et al., 2015). Pay special attention to sections about data dependencies, configuration debt, and the complexity of ML pipelines. Take notes on the key arguments: why ML code is only a small fraction of production ML systems, and where most of the operational cost lies. Then, write a one‑paragraph reflection on how this paper informs the need for MLOps. This step will give you a deep understanding of the systemic problems that MLOps aims to solve.",
              "whatToSearch": "hidden technical debt machine learning paper",
              "resources": [
                {
                  "title": "Hidden Technical Debt",
                  "url": "https://proceedings.neurips.cc/paper/2015/file/86df7dcfd8962af59488724d5b2ad41c-Paper.pdf",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Review Google's Rules of ML and extract actionable guidelines",
              "description": "Read Google's 'Rules of ML' guide. Focus on rules about monitoring, pipeline simplicity, and avoiding over‑engineering. For each rule, write a short note on how it applies to a project you have worked on (or a hypothetical ML project). Pay particular attention to rules that discuss data validation, feature engineering, and deployment strategies. After reading, you should be able to recall at least five rules that are directly relevant to production ML. This exercise will ground MLOps concepts in practical, battle‑tested advice from one of the world's leading ML teams.",
              "whatToSearch": "google rules of ml production guidelines",
              "resources": [
                {
                  "title": "Rules of ML",
                  "url": "https://developers.google.com/machine-learning/guides/rules-of-ml",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "mlops introduction ml lifecycle production",
          "resources": [
            {
              "title": "MLOps Guide",
              "url": "https://ml-ops.org/",
              "type": "article"
            }
          ],
          "subtopics": [
            {
              "title": "What is MLOps?",
              "description": "MLOps (Machine Learning Operations) is the practice of applying DevOps principles—automation, versioning, continuous integration and delivery—to the machine learning lifecycle. It sits at the intersection of ML, DevOps, and data engineering. Unlike traditional software, ML systems involve data pipelines, model training, evaluation, and deployment, each with its own failure modes. MLOps aims to make the transition from experiment to production reliable and repeatable. Key concerns include versioning models and data, automating training and deployment pipelines, and monitoring model performance in production. As ML moves from research to core business systems, MLOps becomes essential for scaling and maintaining these systems.",
              "whatToSearch": "what is mlops definition",
              "resources": [
                {
                  "title": "MLOps Principles",
                  "url": "https://ml-ops.org/content/mlops-principles",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Why do we need MLOps?",
              "description": "Production ML faces unique challenges: models degrade over time as data drifts, experiments are hard to reproduce, and 'it works on my machine' is even more common than in traditional software. MLOps addresses repeatability (same code and data should produce the same model), reliability (models should be tested and deployed safely), and scalability (serving millions of requests, retraining on new data). Without MLOps, teams spend more time firefighting than iterating. MLOps provides automation for training, validation, deployment, and monitoring so engineers can focus on improving models rather than debugging pipelines.",
              "whatToSearch": "why mlops production ml challenges",
              "resources": [
                {
                  "title": "Hidden Technical Debt",
                  "url": "https://proceedings.neurips.cc/paper/2015/file/86df7dcfd8962af59488724d5b2ad41c-Paper.pdf",
                  "type": "article"
                }
              ]
            },
            {
              "title": "The ML Lifecycle",
              "description": "The ML lifecycle spans design (problem formulation, metrics), model development (data collection, training, evaluation), and operations (deployment, monitoring, retraining). Each phase feeds into the next: design decisions affect data requirements; development outputs models and metrics; operations surfaces drift and feedback for retraining. MLOps automates handoffs between these phases—e.g., triggering retraining when drift is detected or promoting a model from staging to production after validation. Understanding the full lifecycle helps you design pipelines and tooling that reduce friction and accelerate iteration.",
              "whatToSearch": "machine learning lifecycle design development operations",
              "resources": [
                {
                  "title": "ML Lifecycle",
                  "url": "https://developers.google.com/machine-learning/guides/rules-of-ml",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Environment & Tooling",
          "description": "A robust development environment is essential for MLOps. You will need to work with Linux, containers, Python, and various ML tools. This topic covers Linux fundamentals (command line, SSH, shell scripting), setting up a development environment with VS Code and WSL (for Windows users), and using Python environment managers (conda or venv). You will also learn how to use Git for version control of code and configuration, and how to avoid committing large files or secrets. By the end, you will have a professional, reproducible setup that will serve you throughout the MLOps roadmap.",
          "preparationIntro": {
            "intro": "A robust environment is essential for MLOps: you will run Docker, Kubernetes, Python, and heavy workloads. Linux familiarity, a good editor, and proper Python isolation set the foundation.",
            "points": [
              "Linux: command line, SSH, and shell scripting for servers and containers.",
              "Development: VS Code, WSL (Windows), and Python environment management (conda/venv)."
            ]
          },
          "preparationSteps": [
            {
              "title": "Refresh Linux command line and SSH basics",
              "description": "Open your terminal (or WSL on Windows). Practice essential commands: `cd`, `ls`, `pwd`, `mkdir`, `rm`, `cp`, `mv`. Learn how to use `grep` to search files and `ps` to list processes. Set up an SSH key pair with `ssh-keygen` and connect to a remote server (or use a local virtual machine). Write a simple shell script that backs up a directory. These skills are fundamental because most MLOps work happens on remote Linux servers, containers, or cloud VMs. By the end, you should be comfortable navigating the filesystem, editing files, and running basic scripts from the command line. This step directly supports the Linux Fundamentals subtopic.",
              "whatToSearch": "linux command line ssh scripting basics",
              "resources": [
                {
                  "title": "Linux Journey",
                  "url": "https://linuxjourney.com/",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Set up VS Code, WSL, and a Python virtual environment",
              "description": "Install Visual Studio Code and the Remote Development extension pack. If you are on Windows, install WSL (Windows Subsystem for Linux) and set up a Linux distribution (e.g., Ubuntu). Open VS Code and connect to your WSL instance. Create a new folder for your MLOps projects. Inside that folder, create a Python virtual environment using `python -m venv venv` (or `conda create -n mlops-env python=3.10`). Activate the environment and install essential packages: `pip install numpy pandas scikit-learn jupyter`. Verify that the environment works by opening a Jupyter notebook and running a simple cell. This step ensures you have a fully configured development environment matching the Development Setup subtopic.",
              "whatToSearch": "vs code wsl python virtual environment mlops",
              "resources": [
                {
                  "title": "VS Code WSL",
                  "url": "https://code.visualstudio.com/docs/remote/wsl",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Initialize a Git repository, make commits, and push to a remote",
              "description": "Create a new directory for a test project. Run `git init` to turn it into a repository. Create a `README.md` file and a simple Python script. Stage the files with `git add .` and commit them with `git commit -m 'Initial commit'`. Go to GitHub (or GitLab) and create a new empty repository. Add the remote with `git remote add origin <url>` and push your commits with `git push -u origin main`. Then, create a new branch `feature-logging`, add a logging configuration to your script, commit, and push the branch. Finally, merge the branch into main and delete it. This step gives you hands‑on experience with the core Git workflow that you will use for all MLOps projects.",
              "whatToSearch": "git init commit push branch merge",
              "resources": [
                {
                  "title": "Git Documentation",
                  "url": "https://git-scm.com/doc",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "mlops development environment linux python conda",
          "resources": [
            {
              "title": "Setup Guide",
              "url": "https://madewithml.com/courses/mlops/setup/",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Linux Fundamentals",
              "description": "Linux is the default operating system for ML servers, cloud instances, and containers. You need command‑line proficiency: navigating the filesystem with `cd`, `ls`, `pwd`; managing processes with `ps`, `top`, `kill`; and using SSH for remote access. Shell scripting (bash) helps automate repetitive tasks—e.g., running training jobs, copying logs, or cleaning up old model versions. Many MLOps tools (Docker, Kubernetes, Airflow) run on Linux; even on Windows, WSL provides a Linux environment. Comfort with Linux reduces friction when debugging production issues or provisioning cloud resources.",
              "whatToSearch": "linux command line for mlops",
              "resources": [
                {
                  "title": "Linux Journey",
                  "url": "https://linuxjourney.com/",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Development Setup",
              "description": "Use VS Code with extensions for Python, YAML, and Docker. On Windows, enable WSL (Windows Subsystem for Linux) to run a full Linux environment. Manage Python environments with conda (good for data science stacks with CUDA) or `venv` plus `pip`. Create a dedicated environment per project to avoid dependency conflicts. Use `.env` files to store secrets (e.g., API keys, database passwords) and never commit them to Git. A consistent setup across your team improves reproducibility and reduces onboarding time. This foundation will support all the MLOps tools you will learn.",
              "whatToSearch": "vs code wsl python environment mlops",
              "resources": [
                {
                  "title": "Conda/Venv",
                  "url": "https://realpython.com/python-virtual-environments-a-primer/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Git & Version Control",
              "description": "Git is essential for versioning code, configuration, and pipeline definitions. Use branching strategies (e.g., Git Flow or trunk‑based) for experiments and feature development. Tag releases for reproducibility. Store large files (datasets, model weights) outside Git using DVC or Git LFS. Commit frequently with clear, descriptive messages. Integrate Git with CI/CD (GitHub Actions, GitLab CI) to run tests and deployments automatically. A clean Git history and a well‑defined branching model make collaboration and rollbacks much easier. This practice is as important in MLOps as in traditional software engineering.",
              "whatToSearch": "git version control for ml projects",
              "resources": [
                {
                  "title": "Git Documentation",
                  "url": "https://git-scm.com/doc",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 2,
      "title": "Containerization & Orchestration Basics",
      "description": "Containerization and orchestration are fundamental to MLOps. This section teaches you how to package ML code and dependencies into Docker containers, ensuring reproducibility across environments. You will learn to write Dockerfiles, use GPU support, apply multi‑stage builds, and version images. Then you will move to Kubernetes, the industry standard for orchestrating containers at scale. You will understand Pods, Deployments, Services, and how to run ML inference on Kubernetes. By the end, you will be able to containerize any ML model and deploy it on a Kubernetes cluster.",
      "topics": [
        {
          "title": "Docker for Machine Learning",
          "description": "Docker containers package your ML code, dependencies, and runtime into a single image that runs the same way on your laptop, in CI, and in production. This topic covers writing Dockerfiles with layered builds to keep images efficient, using the NVIDIA Container Toolkit to enable GPU acceleration, applying multi‑stage builds to shrink image size, and versioning images in a registry. By the end, you will be able to containerize any ML training or inference workload and share it reliably.",
          "preparationIntro": {
            "intro": "Docker packages your ML code, dependencies, and runtime into reproducible images. Containers ensure consistency from laptop to cloud and make scaling easier.",
            "points": [
              "Dockerfile: layered builds, base images, and environment isolation.",
              "GPU: NVIDIA Container Toolkit for GPU acceleration in containers.",
              "Multi-stage builds: slim production images without build tools."
            ]
          },
          "preparationSteps": [
            {
              "title": "Install Docker and build a basic Python image",
              "description": "Install Docker Desktop (or Docker Engine on Linux). Open your terminal and run `docker run hello-world` to verify the installation. Then, create a simple Python script `script.py` that prints 'Hello MLOps'. Write a `Dockerfile` with `FROM python:3.10-slim`, `COPY script.py .`, and `CMD [\"python\", \"script.py\"]`. Build the image with `docker build -t my-python-app .` and run it with `docker run my-python-app`. Also practice `docker ps` to see running containers, `docker logs` to view output, and `docker exec` to run commands inside a running container. This step gives you the core Docker workflow you will use for every ML project.",
              "whatToSearch": "docker install first container python ml",
              "resources": [
                {
                  "title": "Docker",
                  "url": "https://docs.docker.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Write a Dockerfile with GPU support for an ML training script",
              "description": "Create a small PyTorch or TensorFlow script that trains a dummy model (e.g., a linear layer on random data). Write a `Dockerfile` that starts from `nvidia/cuda:12.1-runtime-ubuntu22.04` (or `pytorch/pytorch:2.0.1-cuda11.7-cudnn8-runtime`). Install required Python packages. Copy your script and set the command. Build the image and run it with `docker run --gpus all my-ml-training`. Verify that the GPU is accessible inside the container by running `nvidia-smi`. This step teaches you how to leverage GPUs inside containers, essential for training and inference on real ML models.",
              "whatToSearch": "docker gpu nvidia container toolkit pytorch",
              "resources": [
                {
                  "title": "NVIDIA Container Toolkit",
                  "url": "https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Apply multi‑stage builds to slim down a Docker image",
              "description": "Take an existing Dockerfile that installs build dependencies (e.g., `gcc`, `python3-dev`) and builds a Python package. Refactor it into a multi‑stage build. Use a first stage (e.g., `builder`) that installs build tools and compiles any extensions. In the final stage, copy only the compiled artifacts and runtime dependencies. Use a slim base image like `python:3.10-slim`. Compare the image sizes using `docker images` before and after. This step demonstrates how to reduce image size, which speeds up deployment and reduces storage costs.",
              "whatToSearch": "docker multi-stage build python slim",
              "resources": [
                {
                  "title": "Docker",
                  "url": "https://docs.docker.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Tag and push an image to a container registry",
              "description": "Create a Docker Hub account (or use a cloud registry like AWS ECR or GCP GCR). Build an image and tag it with a version, e.g., `docker tag my-ml-app yourusername/my-ml-app:v1.0.0`. Log in to the registry with `docker login`. Push the image with `docker push yourusername/my-ml-app:v1.0.0`. Then, on another machine (or after cleaning local images), pull the image with `docker pull yourusername/my-ml-app:v1.0.0` and run it to confirm it works. This step gives you hands‑on experience with image versioning and distribution, which is critical for CI/CD and reproducible deployments.",
              "whatToSearch": "docker tag push registry ecr",
              "resources": [
                {
                  "title": "Docker Registry",
                  "url": "https://docs.docker.com/registry/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "docker ml containerization machine learning",
          "resources": [
            {
              "title": "Docker",
              "url": "https://docs.docker.com/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Building Images",
              "description": "Docker images are built from Dockerfiles, which are text files with instructions like `FROM`, `COPY`, `RUN`, and `CMD`. To keep builds efficient, order instructions so that less‑frequently‑changed layers (e.g., `pip install`) come before frequently‑changed code. Use `requirements.txt` to pin exact package versions. Choose a base image that is minimal but sufficient for your workload—for ML, `python:3.10-slim` is a good start. Avoid `:latest` tags because they break reproducibility. The same Dockerfile should produce the same image every time. After building, you can run containers locally, test them, and then push to a registry. Mastering Dockerfiles is the first step to containerizing any ML application.",
              "whatToSearch": "dockerfile best practices ml",
              "resources": [
                {
                  "title": "Docker",
                  "url": "https://docs.docker.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "NVIDIA Container Toolkit",
              "description": "The NVIDIA Container Toolkit allows Docker containers to access the host's GPUs. Without it, GPU‑accelerated libraries like CUDA and PyTorch cannot see the GPU. Install the toolkit on a Linux host (or use a cloud VM with NVIDIA drivers). After installation, you can run containers with `--gpus all` to expose all GPUs. You can also limit to specific GPUs with `--gpus device=0`. In Kubernetes, the NVIDIA device plugin schedules pods on nodes with GPUs. For ML training and inference, GPU support in containers is non‑negotiable. Always test by running `nvidia-smi` inside the container to confirm visibility.",
              "whatToSearch": "nvidia container toolkit docker ml",
              "resources": [
                {
                  "title": "GPU Support",
                  "url": "https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Multi-stage Builds",
              "description": "Multi‑stage builds allow you to separate the build environment from the runtime environment. The first stage installs compilers, build tools, and dependencies. The final stage copies only the artifacts needed to run the application (e.g., compiled binaries, Python packages, model weights). This reduces the final image size because it excludes build tools and intermediate files. For ML, a common pattern is: a build stage that installs PyTorch from source (if needed) and a runtime stage that copies the installed packages and the model. Smaller images mean faster pulls in CI/CD and lower storage costs in production.",
              "whatToSearch": "docker multi-stage build python ml",
              "resources": [
                {
                  "title": "Docker",
                  "url": "https://docs.docker.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Docker Registry & Image Versioning",
              "description": "A container registry stores and distributes Docker images. Popular options include Docker Hub (public, simple), AWS ECR (tight integration with AWS), and GCP GCR. Tag images with semantic version numbers (e.g., `v1.2.3`) or with the Git commit hash to trace an image back to the code that built it. Use immutable tags for production environments. Push images from CI pipelines, and pull them in deployment steps. For ML, version not only your code but also the model weights (by baking them into the image or referencing a versioned artifact). Good versioning ensures that any deployment can be reproduced exactly.",
              "whatToSearch": "docker registry ecr versioning ml",
              "resources": [
                {
                  "title": "Docker Registry",
                  "url": "https://docs.docker.com/registry/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Kubernetes Fundamentals",
          "description": "Kubernetes orchestrates containers across clusters of machines, handling scheduling, scaling, and self‑healing. This topic introduces the core concepts: Pods (the smallest deployable unit), Deployments (managing replicas and updates), Services (providing stable networking), and ConfigMaps/Secrets (managing configuration). You will also learn how Kubernetes applies to ML workloads, including GPU scheduling, scaling inference, and running training jobs. By the end, you will be able to deploy a containerized ML model on a Kubernetes cluster and scale it.",
          "preparationIntro": {
            "intro": "Kubernetes orchestrates containers across clusters. It handles scheduling, scaling, and self-healing—essential for ML workloads that need to scale inference or run distributed training.",
            "points": [
              "Pods, Deployments, Services, Nodes: core Kubernetes concepts.",
              "ML on K8s: scaling inference, GPU scheduling, and platform abstractions."
            ]
          },
          "preparationSteps": [
            {
              "title": "Set up minikube and deploy a basic Deployment and Service",
              "description": "Install minikube (or kind) and start a local cluster with `minikube start`. Create a `deployment.yaml` file that defines a Deployment with two replicas of an nginx container. Apply it with `kubectl apply -f deployment.yaml`. Then create a Service of type `ClusterIP` that selects the pods. Use `kubectl port-forward service/my-service 8080:80` to access it locally. Scale the deployment with `kubectl scale deployment nginx --replicas=5` and observe the pods being created. This hands‑on step gives you a working understanding of Pods, Deployments, and Services.",
              "whatToSearch": "minikube deployment service tutorial",
              "resources": [
                {
                  "title": "K8s Basics",
                  "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Deploy a containerized ML inference model on Kubernetes",
              "description": "Take the Docker image you built earlier (a simple ML model with a REST API). Write a Deployment YAML that specifies the container image, ports, and resource requests (e.g., memory and CPU). Apply the Deployment. Then create a Service of type `NodePort` or `LoadBalancer` (if using a cloud cluster). Test the inference endpoint by sending an HTTP request to the service IP. Add health checks (liveness and readiness probes) to the Deployment. This step bridges containerization and orchestration, showing you how to run a real ML service on Kubernetes.",
              "whatToSearch": "deploy ml model kubernetes rest api",
              "resources": [
                {
                  "title": "K8s Concepts",
                  "url": "https://kubernetes.io/docs/concepts/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Store configuration and secrets using ConfigMaps and Secrets",
              "description": "Create a ConfigMap that holds environment variables like `LOG_LEVEL=INFO` and `MODEL_PATH=/models/v1`. Create a Secret that stores a database password (e.g., `DB_PASSWORD=supersecret`). In your Deployment YAML, reference both as environment variables (using `envFrom` or `valueFrom`). Apply the Deployment and verify inside the pod that the variables are set correctly. Then, modify the ConfigMap and update the Deployment to see how pods can pick up new configuration (you may need to restart the pods). This step teaches you how to manage configuration separately from the container image, a key practice for production ML systems.",
              "whatToSearch": "kubernetes configmap secrets ml",
              "resources": [
                {
                  "title": "ConfigMaps",
                  "url": "https://kubernetes.io/docs/concepts/configuration/configmap/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "kubernetes ml orchestration scaling inference",
          "resources": [
            {
              "title": "K8s Basics",
              "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Architecture",
              "description": "Kubernetes organizes workloads into Pods (one or more containers), Deployments (declarative updates for Pods), Services (stable network identity for Pods), and Nodes (workers running Pods). The control plane (API server, scheduler, controller manager) manages the desired state; kubelet on each node runs Pods. Understanding these primitives lets you deploy ML services, scale replicas, and roll out updates. ConfigMaps and Secrets store config and credentials. Ingress handles external traffic. Most ML platforms (KServe, Seldon) build on these concepts.",
              "whatToSearch": "kubernetes architecture pods deployments",
              "resources": [
                {
                  "title": "K8s Concepts",
                  "url": "https://kubernetes.io/docs/concepts/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "ML on K8s",
              "description": "Kubernetes is the de facto standard for running ML workloads at scale. It provides GPU scheduling (via device plugins), horizontal scaling (HPA), and canary deployments. ML‑specific tools like KServe and Seldon Core add custom resources for model serving—e.g., InferenceService with autoscaling and traffic splitting. Kubeflow runs training pipelines on K8s. Using K8s for ML means consistent infra across training and serving, cloud‑portable deployments, and integration with existing DevOps tooling.",
              "whatToSearch": "kubernetes ml model serving kserve",
              "resources": [
                {
                  "title": "K8s Concepts",
                  "url": "https://kubernetes.io/docs/concepts/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "ConfigMaps & Secrets",
              "description": "ConfigMaps store non‑sensitive configuration (env vars, config files); Secrets store sensitive data (API keys, passwords). Mount them as environment variables or volumes in Pods. Use Kubernetes Secrets or external secret managers (Vault, AWS Secrets Manager) for production. Never hardcode credentials. Rotate secrets regularly. For ML, use Secrets for model registry tokens, cloud credentials, and DB passwords. ConfigMaps for feature store URLs, model URIs, and hyperparameters. This separation of configuration from code improves security and flexibility.",
              "whatToSearch": "kubernetes configmap secrets ml",
              "resources": [
                {
                  "title": "ConfigMaps",
                  "url": "https://kubernetes.io/docs/concepts/configuration/configmap/",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 3,
      "title": "CI/CD for ML",
      "description": "Continuous Integration and Continuous Delivery (CI/CD) automate testing, validation, and deployment of ML systems. This section covers GitHub Actions workflows for linting, testing, and triggering training, as well as CML (Continuous Machine Learning) for ML‑specific reporting. You will also learn data validation with Pandera and Great Expectations, model testing (unit, metamorphic, performance), and integration/smoke testing. By the end, you will be able to build reliable CI/CD pipelines that catch issues early and ensure only validated models reach production.",
      "topics": [
        {
          "title": "GitHub Actions",
          "description": "GitHub Actions automates software workflows directly in your repository. For ML projects, you can run linting, unit tests, data validation, and even trigger model training. This topic covers writing YAML workflows, using runners (including self‑hosted for GPU jobs), and integrating CML (Continuous Machine Learning) to report metrics and plots in pull requests. You will also learn about alternative CI/CD systems like GitLab CI and Jenkins. By the end, you will have a solid CI pipeline that ensures code quality and reproducibility.",
          "preparationIntro": {
            "intro": "GitHub Actions run workflows on events (push, PR). Use them for linting, tests, training triggers, and deployment. CML extends Actions for ML-specific workflows.",
            "points": [
              "Workflows: YAML-based jobs, steps, and runners.",
              "CML: run training, log metrics, and report in PRs."
            ]
          },
          "preparationSteps": [
            {
              "title": "Create a GitHub Actions workflow for linting and unit tests",
              "description": "In your GitHub repository, create the folder `.github/workflows`. Inside it, create a file `ci.yml`. Write a workflow that triggers on `push` and `pull_request` to the `main` branch. Define a job that runs on `ubuntu-latest`. Set up Python (using `actions/setup-python`), install dependencies (e.g., `pip install ruff pytest`), run `ruff check .` for linting, and `pytest tests/` for unit tests. Commit and push the file. Go to the Actions tab to see the workflow run. This step gives you a basic CI pipeline that catches code errors early.",
              "whatToSearch": "github actions python lint test workflow",
              "resources": [
                {
                  "title": "Actions",
                  "url": "https://docs.github.com/en/actions",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Use CML to run a training job and report metrics in a PR",
              "description": "Install CML (`pip install cml`). Create a GitHub Actions workflow that runs on `pull_request`. In the job, checkout the code, set up Python, install dependencies, and run a small training script (e.g., train a model on a small dataset). Use `cml runner` to spin up a cloud GPU instance (or run locally). After training, use `cml pr` to create a comment on the PR with metrics (e.g., accuracy, loss plot) and a report. This step shows how to integrate ML experimentation into CI and share results directly in the pull request.",
              "whatToSearch": "cml github actions ml training pr",
              "resources": [
                {
                  "title": "CML",
                  "url": "https://cml.dev/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Set up a GitLab CI pipeline as an alternative",
              "description": "Create a `.gitlab-ci.yml` file in a GitLab repository. Define stages: `test`, `build`. In the `test` stage, use a Python image, install dependencies, and run `pytest`. In the `build` stage, build a Docker image and push it to the container registry. Use variables and secrets to store credentials. Run the pipeline and examine the logs. Compare the syntax and features with GitHub Actions. This step ensures you understand CI/CD beyond a single platform, which is useful when working in different environments.",
              "whatToSearch": "gitlab ci python ml pipeline",
              "resources": [
                {
                  "title": "GitLab CI",
                  "url": "https://docs.gitlab.com/ee/ci/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "github actions ci/cd ml pipeline automation",
          "resources": [
            {
              "title": "Actions",
              "url": "https://docs.github.com/en/actions",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "CML (Continuous Machine Learning)",
              "description": "CML extends GitHub Actions with ML‑specific capabilities. It can spin up cloud runners (AWS, GCP, Azure) with GPU access, run training jobs, and automatically post reports (metrics, plots, confusion matrices) to pull requests. This bridges the gap between CI and model development: every PR can include evidence of model performance. CML integrates with DVC to version data and models. By using CML, teams can automate model validation and compare candidate models directly in code review, making ML workflows as transparent as traditional software development.",
              "whatToSearch": "cml continuous machine learning",
              "resources": [
                {
                  "title": "CML",
                  "url": "https://cml.dev/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Workflows & Runners",
              "description": "GitHub Actions workflows are defined in YAML. They consist of jobs, each running on a runner (a virtual machine). Runners can be GitHub‑hosted (Ubuntu, Windows, macOS) or self‑hosted (your own infrastructure). For ML workloads that need GPUs, you often need self‑hosted runners or use larger hosted runners. Use caching (`actions/cache`) to speed up dependency installation. Matrix strategies allow testing across multiple Python versions or dependency sets. Secrets store credentials. Workflows can be triggered by push, pull request, schedule, or manually. Understanding workflows and runners is key to efficient CI/CD.",
              "whatToSearch": "github actions workflows runners ml",
              "resources": [
                {
                  "title": "Actions",
                  "url": "https://docs.github.com/en/actions",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "GitLab CI / Jenkins",
              "description": "GitLab CI and Jenkins are alternatives to GitHub Actions. GitLab CI uses `.gitlab-ci.yml` with stages, jobs, and runners (including auto‑scaling). It supports Docker‑in‑Docker, artifacts, and environment variables. Jenkins uses declarative or scripted pipelines (Jenkinsfile) and has a vast plugin ecosystem. Both can be used for ML CI/CD: run tests, build images, deploy models. Concepts transfer from GitHub Actions, but the syntax differs. Learning at least one alternative makes you adaptable to different team environments.",
              "whatToSearch": "gitlab ci jenkins ml pipeline",
              "resources": [
                {
                  "title": "GitLab CI",
                  "url": "https://docs.gitlab.com/ee/ci/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Testing & Validation",
          "description": "ML systems require more than unit tests; you must validate data quality and model behavior. This topic covers data validation using Pandera, Pydantic, and Great Expectations to enforce schema and statistical properties. You will learn model testing techniques: unit tests for shapes and edge cases, metamorphic testing for invariants, and performance threshold checks. Integration and smoke testing ensure that the full pipeline works before deployment. By the end, you will be able to catch data and model issues early, preventing failures in production.",
          "preparationIntro": {
            "intro": "ML systems need data and model validation, not just unit tests. Validate schema, distributions, and model behavior to catch issues before production.",
            "points": [
              "Data validation: Pandera, Pydantic, or Great Expectations for schema and distributions.",
              "Model testing: unit tests, metamorphic tests, and performance thresholds."
            ]
          },
          "preparationSteps": [
            {
              "title": "Add Pandera or Pydantic validation to a dataset",
              "description": "Write a Python script that loads a CSV (e.g., a sample dataset). Use Pandera to define a DataFrame schema: specify column names, data types, and ranges (e.g., `age` between 0 and 120). Use `schema.validate(df)` to check the data. If validation fails, raise an exception. Integrate this check into your CI pipeline. For JSON data, use Pydantic models. This step ensures that malformed data fails early, preventing downstream errors in training or inference.",
              "whatToSearch": "pandera pydantic data validation ml",
              "resources": [
                {
                  "title": "Pandera",
                  "url": "https://pandera.readthedocs.io/en/stable/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Write a Great Expectations suite for a dataset",
              "description": "Install `great_expectations`. Initialize a Great Expectations project. Connect to a data source (e.g., a CSV file). Create an expectation suite: define expectations like `expect_column_values_to_not_be_null`, `expect_column_values_to_be_in_set`, `expect_column_values_to_be_between`. Run the suite and generate a data documentation page. Schedule this validation in your pipeline (e.g., as a GitHub Action step). This step gives you a robust framework for data quality monitoring.",
              "whatToSearch": "great expectations data validation ml",
              "resources": [
                {
                  "title": "Great Expectations",
                  "url": "https://greatexpectations.io/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Write model unit tests for shape, edge cases, and performance",
              "description": "Create a small test script that loads your trained model. Write a test to verify that the model's output shape matches the expected number of classes. Write a test for edge inputs (e.g., all zeros, very large numbers, missing values if your model supports them). Finally, compute the model's accuracy on a small held‑out evaluation set and assert that it exceeds a minimum threshold (e.g., >0.7). Use `pytest` to run these tests. Integrate them into your CI workflow. This catches regressions and ensures basic model quality.",
              "whatToSearch": "model unit testing ml shape edge cases",
              "resources": [
                {
                  "title": "Model Tests",
                  "url": "https://www.jeremyjordan.me/testing-ml/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Set up an integration test for the full ML pipeline",
              "description": "Write a script that runs a complete pipeline: data loading, preprocessing, training (or loading a pre‑trained model), and inference on a small batch. Use a temporary test database or in‑memory data. Assert that the final predictions have the expected shape and that no errors occur. Also write a smoke test for a deployed model: send a sample request to the inference endpoint and check the response status code and output format. Run these tests in a staging environment before production.",
              "whatToSearch": "integration test ml pipeline smoke test",
              "resources": [
                {
                  "title": "Testing",
                  "url": "https://madewithml.com/courses/mlops/testing/",
                  "type": "course"
                }
              ]
            }
          ],
          "whatToSearch": "ml testing validation data quality model testing",
          "resources": [
            {
              "title": "Testing",
              "url": "https://madewithml.com/courses/mlops/testing/",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Data Validation",
              "description": "Data validation ensures incoming data matches expected schemas and distributions. Use Pandera to define DataFrame schemas (column names, types, value ranges) and validate training and inference data. Use Pydantic for JSON/dict data. Check for nulls, duplicates, and out‑of‑range values. Data validation should be the first step in any pipeline; if it fails, fail fast. Validation also serves as documentation for downstream consumers. Integrate validation into CI and pre‑deployment gates to prevent bad data from entering your ML system.",
              "whatToSearch": "data validation pandera pydantic ml",
              "resources": [
                {
                  "title": "Pandera",
                  "url": "https://pandera.readthedocs.io/en/stable/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Great Expectations",
              "description": "Great Expectations provides a declarative framework for data quality. You define expectations (e.g., `expect_column_values_to_be_between`, `expect_column_pair_values_to_be_equal`), run them against datasets, and generate human‑readable data documentation. Great Expectations scales to large datasets and supports profiling to infer expectations from data. It can be integrated into Airflow, Prefect, or CI pipelines to block bad data. Use it to build trust in your data and catch issues before they affect models.",
              "whatToSearch": "great expectations data quality ml",
              "resources": [
                {
                  "title": "Great Expectations",
                  "url": "https://greatexpectations.io/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Model Testing",
              "description": "Model testing goes beyond code unit tests. Test that the model returns the correct output shape for a given input shape. Test edge cases: empty input, missing features (if your model handles them), or extreme values. Use metamorphic testing: small perturbations that should not change the output (invariance) or should change it in predictable ways. Also test that the model meets a minimum performance threshold on a small evaluation set. Run these tests in CI to catch regressions before they reach production.",
              "whatToSearch": "ml model testing metamorphic performance",
              "resources": [
                {
                  "title": "Model Tests",
                  "url": "https://www.jeremyjordan.me/testing-ml/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Integration & Smoke Testing",
              "description": "Integration tests verify that all components of your ML pipeline work together: data ingestion, preprocessing, training (or model loading), inference, and post‑processing. Run the pipeline in a test environment with a small dataset and assert no errors occur. Smoke tests check that a deployed model responds to requests correctly: send a sample input to the inference endpoint and verify the HTTP status code and output format. Run these tests in staging before promoting to production. They catch configuration issues and API mismatches.",
              "whatToSearch": "integration smoke test ml pipeline",
              "resources": [
                {
                  "title": "Testing",
                  "url": "https://madewithml.com/courses/mlops/testing/",
                  "type": "course"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 4,
      "title": "Infrastructure & Cloud MLOps",
      "description": "Infrastructure as Code (IaC) and cloud ML platforms are the foundation of scalable, reproducible MLOps. This section teaches you to use Terraform to provision ML resources (storage, compute, and managed services) declaratively. You will learn Terraform basics, cloud provisioning for ML, and reusable modules. Then you will explore managed cloud ML platforms: AWS SageMaker, GCP Vertex AI, and Azure ML. By the end, you will be able to automate infrastructure setup and choose the right cloud ML platform for your needs.",
      "topics": [
        {
          "title": "Infrastructure as Code (IaC)",
          "description": "Infrastructure as Code (IaC) lets you define and manage cloud resources using declarative configuration files, enabling version control, reproducibility, and automation. Terraform is the leading IaC tool. This topic covers Terraform basics (HCL syntax, state management, providers), provisioning ML‑specific cloud resources (S3, SageMaker, Vertex AI, IAM roles), and using modules to encapsulate reusable infrastructure. By the end, you will be able to provision a complete ML environment (storage, compute, and serving) with Terraform.",
          "preparationIntro": {
            "intro": "IaC defines infrastructure in declarative code. Terraform provisions cloud resources (S3, SageMaker, Vertex) so environments are reproducible and version-controlled.",
            "points": [
              "Terraform: HCL syntax, state management, and providers.",
              "Cloud: provision S3, SageMaker, Vertex AI, or similar ML resources."
            ]
          },
          "preparationSteps": [
            {
              "title": "Complete the Terraform intro tutorial and manage state",
              "description": "Install Terraform from developer.hashicorp.com/terraform/downloads. Follow the official 'Get Started' tutorial. Create a working directory and write a Terraform configuration that provisions an AWS S3 bucket (or a GCP Cloud Storage bucket). Run `terraform init`, `terraform plan`, and `terraform apply`. Verify the bucket is created in the cloud console. Then modify the configuration (e.g., add a tag) and run `terraform apply` again to see the incremental update. Finally, run `terraform destroy` to clean up. Also explore the `terraform.tfstate` file and learn why it should be stored remotely (e.g., in an S3 backend) for team collaboration. This step gives you a working knowledge of the core Terraform workflow.",
              "whatToSearch": "terraform intro tutorial state management",
              "resources": [
                {
                  "title": "Terraform Intro",
                  "url": "https://developer.hashicorp.com/terraform/intro",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Provision ML infrastructure for training and serving",
              "description": "Write a Terraform configuration that provisions ML‑specific resources. For AWS: create an S3 bucket for data and models, an IAM role for SageMaker, and a SageMaker notebook instance. For GCP: create a Cloud Storage bucket, a Vertex AI notebook, and a service account. Use the respective Terraform providers (AWS, Google). Apply the configuration and verify that the resources are created. Then, add a SageMaker endpoint (or Vertex AI endpoint) configuration. This step shows you how to automate the entire ML infrastructure stack, making it reproducible and ready for CI/CD integration.",
              "whatToSearch": "terraform aws sagemaker s3 bucket",
              "resources": [
                {
                  "title": "Terraform Intro",
                  "url": "https://developer.hashicorp.com/terraform/intro",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Create and use a Terraform module for reusable ML infrastructure",
              "description": "Extract your ML infrastructure configuration into a reusable module. Create a `modules/` directory and define a module (e.g., `sagemaker-module`) with input variables (e.g., `bucket_name`, `instance_type`) and output values. In your root configuration, call the module with different sets of variables for dev, staging, and production. Apply the configuration and verify that each environment gets its own resources. Publish the module to a private or public registry (e.g., Terraform Cloud, GitHub). This step teaches you to standardize infrastructure across teams and environments, reducing duplication and errors.",
              "whatToSearch": "terraform module ml infrastructure",
              "resources": [
                {
                  "title": "Terraform Modules",
                  "url": "https://developer.hashicorp.com/terraform/language/modules",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "terraform ml infrastructure iac cloud",
          "resources": [
            {
              "title": "Terraform Intro",
              "url": "https://developer.hashicorp.com/terraform/intro",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Terraform Basics",
              "description": "Terraform uses HCL (HashiCorp Configuration Language) to define infrastructure. You declare resources (e.g., `aws_s3_bucket`, `google_storage_bucket`), and Terraform provisions them via providers (AWS, GCP, Azure). The state file tracks what exists; `terraform apply` reconciles desired vs actual. Store state remotely (S3, GCS, Terraform Cloud) for team collaboration and locking. IaC for ML means storage buckets, compute clusters, and ML platforms are version‑controlled and reproducible—no manual console clicks. Understanding Terraform basics is the first step to automating ML infrastructure.",
              "whatToSearch": "terraform basics hcl state providers",
              "resources": [
                {
                  "title": "Terraform Intro",
                  "url": "https://developer.hashicorp.com/terraform/intro",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Cloud Provisioning",
              "description": "Use Terraform to provision ML‑specific cloud resources: S3 or GCS for data and models, SageMaker endpoints or Vertex AI notebooks, IAM roles, and networking. Automate the full stack—storage, compute, and ML services—so new environments are spun up in minutes. Integrate with CI/CD to deploy infrastructure before training or serving. Cloud provisioning for ML reduces manual setup, ensures consistency across dev, staging, and production, and allows you to version infrastructure changes alongside code.",
              "whatToSearch": "terraform aws sagemaker gcp vertex ai",
              "resources": [
                {
                  "title": "Terraform Intro",
                  "url": "https://developer.hashicorp.com/terraform/intro",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Terraform Modules",
              "description": "Terraform modules encapsulate reusable infrastructure components. Create modules for common ML resources: an S3 bucket with lifecycle rules, a SageMaker endpoint, or a GKE cluster with GPU nodes. Version modules in a registry (GitHub, Terraform Cloud). Use modules to standardize environments and reduce duplication. For ML, modules might include: data storage, training compute, model registry, and serving infrastructure. Modules make IaC scalable across teams and enable a consistent, best‑practice approach to provisioning.",
              "whatToSearch": "terraform modules ml reusable infrastructure",
              "resources": [
                {
                  "title": "Terraform Modules",
                  "url": "https://developer.hashicorp.com/terraform/language/modules",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Cloud ML Platforms",
          "description": "Managed cloud ML platforms simplify the MLOps lifecycle by providing integrated services for training, deployment, pipelines, and monitoring. This topic covers the three major platforms: AWS SageMaker (training jobs, endpoints, pipelines), GCP Vertex AI (unified training and deployment, AutoML), and Azure ML (workspaces, experiments, endpoints). You will learn to pick one and explore its core features. By the end, you will be able to run training jobs and deploy models on a managed platform, reducing operational overhead.",
          "choiceTitle": "Pick one cloud and explore",
          "preparationIntro": {
            "intro": "Cloud ML platforms offer managed training, deployment, and pipelines. Pick one (AWS SageMaker, GCP Vertex AI, or Azure ML) and learn its core services.",
            "points": [
              "AWS SageMaker: training jobs, endpoints, pipelines.",
              "GCP Vertex AI: unified training and deployment.",
              "Azure ML: enterprise ML with AML pipelines."
            ]
          },
          "preparationSteps": [
            {
              "title": "Run a training job and deploy an endpoint on AWS SageMaker",
              "description": "Create an AWS account and set up SageMaker Studio or a notebook instance. Upload a simple training script (e.g., a scikit‑learn model on Iris data). Use the SageMaker Python SDK to run a training job: `estimator.fit()`. After training, deploy the model to a real‑time endpoint using `estimator.deploy()`. Test the endpoint by sending a sample request and receiving a prediction. Then, delete the endpoint to avoid charges. This step gives you hands‑on experience with the core SageMaker workflow: train, deploy, and test.",
              "whatToSearch": "aws sagemaker training deployment tutorial",
              "resources": [
                {
                  "title": "SageMaker",
                  "url": "https://aws.amazon.com/sagemaker/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Train and deploy a custom model on GCP Vertex AI",
              "description": "Enable the Vertex AI API in a GCP project. Use the Vertex AI SDK (or the console) to upload a custom training container or a pre‑built framework container. Run a custom training job on Vertex AI. After training, create a model resource and deploy it to an endpoint. Send a prediction request using the Vertex AI Python client. Clean up by undeploying the model and deleting the endpoint. This step introduces you to Vertex AI's unified training and serving interface.",
              "whatToSearch": "gcp vertex ai custom training deployment",
              "resources": [
                {
                  "title": "Vertex AI",
                  "url": "https://cloud.google.com/vertex-ai",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Create an Azure ML workspace, run an experiment, and deploy a model",
              "description": "Create an Azure Machine Learning workspace in the Azure portal. Install the `azureml‑core` SDK. Connect to your workspace, create a compute cluster, and submit a training script (e.g., a scikit‑learn model). Track metrics using `run.log()`. Register the model, then deploy it to an online endpoint (managed endpoint) using the SDK. Send a test request and verify the response. This step covers the core Azure ML workflow: workspace → experiment → model → endpoint.",
              "whatToSearch": "azure machine learning training deployment",
              "resources": [
                {
                  "title": "Azure ML",
                  "url": "https://azure.microsoft.com/en-us/products/machine-learning",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "cloud ml platform sagemaker vertex azure",
          "resources": [
            {
              "title": "SageMaker",
              "url": "https://aws.amazon.com/sagemaker/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "AWS SageMaker",
              "description": "AWS SageMaker is a fully managed service for building, training, and deploying ML models. It offers SageMaker Studio (unified IDE), built‑in algorithms, managed training jobs, automatic model tuning, and real‑time endpoints with auto‑scaling. SageMaker Pipelines orchestrate training and deployment steps. It integrates with S3 for data, CloudWatch for monitoring, and IAM for security. For MLOps, SageMaker provides a model registry and endpoints with canary traffic shifting. Learning SageMaker gives you a powerful, integrated platform that reduces infrastructure management.",
              "whatToSearch": "aws sagemaker training deployment pipelines",
              "resources": [
                {
                  "title": "SageMaker",
                  "url": "https://aws.amazon.com/sagemaker/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "GCP Vertex AI",
              "description": "Vertex AI is Google Cloud's unified ML platform. It combines AutoML (no‑code training) and custom training (for TensorFlow, PyTorch, scikit‑learn) under a single API. Vertex AI Pipelines run serverless workflows. Model Registry tracks model versions, and endpoints support traffic splitting. Vertex AI integrates with BigQuery for data and Cloud Storage for artifacts. Its emphasis on unified tooling and serverless execution simplifies MLOps. For teams already on GCP, Vertex AI offers a smooth path from experimentation to production.",
              "whatToSearch": "gcp vertex ai unified ml platform",
              "resources": [
                {
                  "title": "Vertex AI",
                  "url": "https://cloud.google.com/vertex-ai",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Azure Machine Learning",
              "description": "Azure Machine Learning (AML) is an enterprise‑ready platform with deep integration into the Azure ecosystem. It provides workspaces for collaboration, experiments for tracking, datasets for versioning, and compute clusters for training. AML Pipelines automate workflows, and endpoints (online and batch) serve models. AML supports open‑source frameworks (PyTorch, TensorFlow, scikit‑learn) and integrates with Azure DevOps for CI/CD. For organizations using Microsoft technologies, AML offers a cohesive MLOps solution.",
              "whatToSearch": "azure machine learning pipelines endpoints",
              "resources": [
                {
                  "title": "Azure ML",
                  "url": "https://azure.microsoft.com/en-us/products/machine-learning",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    // =========================================================================
    // PHASE 2: ML LIFECYCLE (Weeks 5-8)
    // =========================================================================
    {
      "section": 5,
      "title": "Experiment Tracking & Optimization",
      "description": "Experiment tracking and hyperparameter tuning are essential for reproducible ML development. This section teaches you to use MLflow (or Weights & Biases) to log parameters, metrics, and artifacts, compare runs, and manage model versions through a model registry. You will also learn hyperparameter tuning with Optuna, including search space design, trial management with parallel execution and pruning, and integration with experiment tracking. By the end, you will be able to systematically explore model configurations and keep a complete record of every training run.",
      "topics": [
        {
          "title": "Experiment Tracking Tools",
          "description": "Experiment tracking tools log hyperparameters, metrics, code versions, and artifacts for each training run, enabling you to compare runs, reproduce results, and promote models to production. This topic covers MLflow (open‑source) and Weights & Biases (hosted). You will learn to log runs, use the model registry to version and stage models, and store artifacts (model files, plots) for reproducibility. By the end, you will have a complete tracking setup that supports collaboration and informed model selection.",
          "preparationIntro": {
            "intro": "Experiment tracking logs parameters, metrics, and artifacts for every run. Compare runs, reproduce experiments, and promote models to production.",
            "points": [
              "MLflow or W&B: log params, metrics, artifacts.",
              "Model registry: version models, stage as Staging or Production."
            ]
          },
          "preparationSteps": [
            {
              "title": "Set up MLflow tracking and log a simple training run",
              "description": "Install MLflow (`pip install mlflow`). Write a Python training script for a small model (e.g., a scikit‑learn classifier on Iris data). At the start of the script, call `mlflow.start_run()`. Use `mlflow.log_param()` to log hyperparameters (e.g., `learning_rate`, `n_estimators`). Use `mlflow.log_metric()` to log the loss and accuracy after each epoch. After training, use `mlflow.log_artifact()` to save the model file and a plot. Finally, call `mlflow.end_run()`. Run the script a few times with different parameters. Then start the MLflow UI with `mlflow ui` and open it in your browser. You should see each run listed with its parameters and metrics. This step gives you a working tracking system that you can use for all your ML projects.",
              "whatToSearch": "mlflow logging parameters metrics artifacts",
              "resources": [
                {
                  "title": "MLflow",
                  "url": "https://mlflow.org/docs/latest/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Register a model in MLflow and transition through lifecycle stages",
              "description": "After logging a run with a trained model, use the MLflow Model Registry. In the MLflow UI, click on the run, then the model artifact (e.g., `model`), and then the 'Register Model' button. Give it a name (e.g., `iris_classifier`). This creates a registered model version. Now, use the UI to transition the model from `None` to `Staging` (for validation) and then to `Production` (for live traffic). Alternatively, do this programmatically with the MLflow client: `from mlflow.tracking import MlflowClient; client = MlflowClient(); client.transition_model_version_stage(name, version, stage='Staging')`. This step demonstrates how to version models and control which version is used in production, a key practice for MLOps.",
              "whatToSearch": "mlflow model registry staging production",
              "resources": [
                {
                  "title": "MLflow",
                  "url": "https://mlflow.org/docs/latest/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Log artifacts and compare runs in the MLflow UI",
              "description": "Enhance your training script to log additional artifacts: a confusion matrix plot (using `matplotlib`) and a CSV file with predictions. Use `mlflow.log_figure()` or `mlflow.log_artifact()`. Run the script several times with different hyperparameters. Then, in the MLflow UI, use the 'Compare Runs' feature: select multiple runs and view a table of parameters and metrics. Use the parallel coordinates plot to see how hyperparameters affect accuracy. Also, use the filter bar to find runs where accuracy > 0.95. This step teaches you to use the UI for experiment analysis, helping you identify the best models quickly.",
              "whatToSearch": "mlflow compare runs ui artifacts",
              "resources": [
                {
                  "title": "MLflow",
                  "url": "https://mlflow.org/docs/latest/index.html",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "mlflow experiment tracking model registry",
          "resources": [
            {
              "title": "MLflow",
              "url": "https://mlflow.org/docs/latest/index.html",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "MLflow & W&B",
              "description": "MLflow and Weights & Biases (W&B) are leading experiment tracking tools. You log hyperparameters, metrics, and artifacts (model files, plots) for each run. Both provide a UI to compare runs, filter by parameters, and visualize metric trends. MLflow is open‑source and can be self‑hosted, which is ideal for teams that need full control. W&B offers a hosted service with powerful collaboration features. Both integrate with PyTorch, TensorFlow, and scikit‑learn. Use experiment tracking from the very first run; otherwise, you will lose the ability to reproduce results or know what worked. After this, you will never have to guess which hyperparameters produced a given model.",
              "whatToSearch": "mlflow wandb experiment tracking",
              "resources": [
                {
                  "title": "MLflow",
                  "url": "https://mlflow.org/docs/latest/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Model Registry",
              "description": "A model registry centralizes model versions and their lifecycle stages. You register a model from a run, then transition it through stages: `Staging` (for validation), `Production` (for live serving), `Archived` (for deprecated versions). The registry links to the training run, artifacts, and metadata. Use it to promote models from CI, roll back if a new version performs worse, and track which model is currently in production. MLflow and W&B have built‑in registries; cloud platforms (SageMaker, Vertex) offer similar functionality. Without a registry, you risk deploying the wrong model version and losing reproducibility.",
              "whatToSearch": "mlflow model registry lifecycle",
              "resources": [
                {
                  "title": "MLflow",
                  "url": "https://mlflow.org/docs/latest/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Artifact Storage & Visualization",
              "description": "Artifact storage saves model files, plots, and datasets alongside run metadata. MLflow uses a backend store (S3, GCS, or local) for artifacts; W&B uses its hosted storage. You can log figures, text files, or any binary. The UI then allows you to compare runs by viewing artifacts side by side. For example, you can log a confusion matrix for each run and visually compare them to see which model makes fewer errors. Visualization of hyperparameter importance (e.g., parallel coordinates plots) helps you understand which parameters matter most. Good artifact storage ensures that every experiment is fully reproducible, because you have both the code version and the outputs.",
              "whatToSearch": "mlflow artifact storage visualization",
              "resources": [
                {
                  "title": "MLflow",
                  "url": "https://mlflow.org/docs/latest/index.html",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Hyperparameter Tuning",
          "description": "Hyperparameter tuning automates the search for the best model configuration. This topic covers Optuna, a Bayesian optimization framework. You will learn to define search spaces, create objective functions, run studies, and use trial management features like parallel execution and pruning. You will also integrate Optuna with MLflow to track tuning runs. By the end, you will be able to efficiently explore hyperparameter spaces and identify optimal configurations with minimal manual effort.",
          "preparationIntro": {
            "intro": "Hyperparameter tuning automates the search for optimal model config. Optuna uses Bayesian optimization to efficiently explore the space.",
            "points": [
              "Optuna: define search space, objective, and run studies.",
              "Trial management: parallel trials, pruning, and visualization."
            ]
          },
          "preparationSteps": [
            {
              "title": "Run an Optuna study with a simple objective function",
              "description": "Install Optuna (`pip install optuna`). Write a function that trains a small model (e.g., a random forest on Iris data) and returns the validation accuracy (or negative loss, since Optuna minimizes). Define a search space: use `suggest_int('n_estimators', 10, 200)`, `suggest_float('max_depth', 3, 20, log=True)`, `suggest_categorical('criterion', ['gini', 'entropy'])`. Create a study with `study = optuna.create_study(direction='maximize')` and run `study.optimize(objective, n_trials=20)`. Print the best parameters and best value. This step gives you a working hyperparameter optimization loop.",
              "whatToSearch": "optuna hyperparameter tuning python example",
              "resources": [
                {
                  "title": "Optuna",
                  "url": "https://optuna.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Implement parallel trials and pruning in Optuna",
              "description": "Modify your objective function to accept a `trial` object and use `trial.report(intermediate_value, step)` to report intermediate metrics (e.g., validation accuracy after each epoch). Then, enable pruning by adding a pruner to the study: `study = optuna.create_study(pruner=optuna.pruners.MedianPruner())`. Run trials in parallel by setting `n_jobs=4` in `study.optimize()` or use distributed storage (e.g., SQLite). Observe that unpromising trials are terminated early, saving compute time. This step teaches you to scale tuning across multiple cores and stop bad trials early, essential for large‑scale hyperparameter searches.",
              "whatToSearch": "optuna parallel trials pruning",
              "resources": [
                {
                  "title": "Optuna",
                  "url": "https://optuna.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Design and tune a search space for a real model",
              "description": "Take a real model (e.g., a neural network in PyTorch or a gradient boosting model). Identify its hyperparameters: learning rate, number of layers, dropout rate, etc. Design a search space using `suggest_float` with `log=True` for learning rate (e.g., `1e-5` to `1e-1`). Use conditional spaces: if you choose a certain architecture, then some parameters become relevant. Run a study with `n_trials=50` and visualize the optimization history using `optuna.visualization.plot_optimization_history(study)`. Also plot parameter importance (`plot_param_importances`). Based on the plots, refine the search space and run another study. This step gives you practical experience in designing effective searches, a skill that greatly improves model performance.",
              "whatToSearch": "optuna search space design conditional",
              "resources": [
                {
                  "title": "Optuna",
                  "url": "https://optuna.org/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "optuna hyperparameter tuning bayesian optimization",
          "resources": [
            {
              "title": "Optuna",
              "url": "https://optuna.org/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Optuna Basics",
              "description": "Optuna is a hyperparameter optimization framework that uses Bayesian optimization to efficiently search high‑dimensional spaces. You define a search space using methods like `suggest_int`, `suggest_float`, and `suggest_categorical`. The objective function returns a metric to minimize (or maximize). Optuna builds a probabilistic model of the objective and proposes promising new trials. It also supports pruning to stop bad trials early. Compared to grid search, Optuna finds better configurations with far fewer trials. It integrates with PyTorch, TensorFlow, and scikit‑learn. After mastering the basics, you can automatically tune models with minimal manual intervention.",
              "whatToSearch": "optuna bayesian optimization basics",
              "resources": [
                {
                  "title": "Optuna",
                  "url": "https://optuna.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Trial Management",
              "description": "Optuna studies manage many trials. You can run trials in parallel using `n_jobs` or distributed workers. Pruners (e.g., `MedianPruner`, `HyperbandPruner`) stop trials that show poor intermediate results, saving computational resources. Visualize the study with `plot_optimization_history`, `plot_parallel_coordinate`, and `plot_param_importances`. You can persist studies to SQLite or a database to resume after interruption. Integration with MLflow or W&B logs each trial as a separate run. Good trial management ensures that large tuning jobs finish efficiently and results are easy to analyze.",
              "whatToSearch": "optuna trial management pruning visualization",
              "resources": [
                {
                  "title": "Optuna",
                  "url": "https://optuna.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Search Space Design",
              "description": "Designing the search space is crucial for effective tuning. Use `suggest_float` with `log=True` for parameters that span orders of magnitude (e.g., learning rate). Use `suggest_int` for integers and `suggest_categorical` for discrete choices. Avoid overly wide ranges that waste trials; start from reasonable defaults informed by prior work. Use conditional spaces (e.g., `if trial.suggest_categorical('activation', ['relu', 'tanh']) == 'relu'`) to handle parameters that only apply to certain choices. After a preliminary study, narrow the search space around the promising region. Well‑designed search spaces lead to faster convergence and better final models.",
              "whatToSearch": "optuna search space design",
              "resources": [
                {
                  "title": "Optuna",
                  "url": "https://optuna.org/",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 6,
      "title": "Orchestration & Data Pipelines",
      "description": "Workflow orchestration and ML pipelines manage complex, multi‑step dependencies in data processing and model training. This section covers Apache Airflow, Prefect, and Dagster for orchestrating tasks with retries and monitoring. You will also learn Kubeflow Pipelines and TFX for container‑based ML workflows, including pipeline versioning and caching. By the end, you will be able to design robust, scalable pipelines that automate data preparation, training, and deployment.",
      "topics": [
        {
          "title": "Workflow Orchestration",
          "description": "Workflow orchestration tools schedule and run multi‑step data and ML pipelines. This topic introduces Apache Airflow (DAGs, operators, scheduling), Prefect and Dagster as modern Python‑native alternatives, and core concepts like task dependencies, retries, and failure handling. You will learn to define, run, and monitor pipelines, and to integrate ML tasks (data ingestion, training, evaluation). By the end, you will be able to build reliable pipelines that handle failures gracefully and scale across environments.",
          "preparationIntro": {
            "intro": "Workflow orchestration schedules and runs multi-step pipelines. Airflow uses DAGs; Prefect and Dagster offer modern alternatives with better Python ergonomics.",
            "points": [
              "Apache Airflow: DAGs, tasks, scheduling, and monitoring.",
              "Prefect/Dagster: Python-native orchestration for data and ML."
            ]
          },
          "preparationSteps": [
            {
              "title": "Create a simple Airflow DAG with two tasks",
              "description": "Install Apache Airflow using the official quickstart (or via `docker-compose`). Create a DAG file in the `dags/` folder. Define a DAG with `schedule_interval='@daily'` and a `start_date` in the past. Add two tasks using `PythonOperator`: one that downloads a dataset (e.g., a CSV from a URL) and one that preprocesses it (e.g., cleans nulls). Set the second task to depend on the first using `>>`. Run the DAG manually using `airflow dags trigger my_dag`. Use the Airflow UI to monitor task status, view logs, and retry a failed task. This step gives you a working Airflow DAG and an understanding of the core concepts.",
              "whatToSearch": "apache airflow pythonoperator dag tutorial",
              "resources": [
                {
                  "title": "Airflow Intro",
                  "url": "https://airflow.apache.org/docs/apache-airflow/stable/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Build a Python‑native flow with Prefect or Dagster",
              "description": "Install Prefect (`pip install prefect`) or Dagster (`pip install dagster`). Write a flow that extracts data from an API, transforms it, and loads it into a CSV. Use `@flow` decorator (Prefect) or `@op` / `@job` (Dagster). Add retries with `retries=3` and configure logging. Run the flow locally from the command line. Compare the experience with Airflow: note the simpler setup, native Python syntax, and the ability to run the same code in a local development environment. This step introduces you to modern orchestration alternatives that are often easier for data teams to adopt.",
              "whatToSearch": "prefect dagster python native flow",
              "resources": [
                {
                  "title": "Prefect",
                  "url": "https://www.prefect.io/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Configure task dependencies, retries, and failure handling",
              "description": "Take the Airflow DAG from the first step. Add a third task that trains a model, depending on the preprocessing task. Use `task_3.set_upstream(task_2)`. Set `retries=2` and `retry_delay=timedelta(minutes=1)` on each operator. Simulate a failure in the download task (e.g., by using a wrong URL) and observe the retry behavior. Then add an `on_failure_callback` that sends an alert to a webhook (e.g., Slack). In the UI, check the task duration and dependency graph. This step teaches you to make pipelines robust against transient failures and to notify on critical errors.",
              "whatToSearch": "airflow task dependencies retries failure callback",
              "resources": [
                {
                  "title": "Airflow",
                  "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "airflow prefect dagster workflow orchestration",
          "resources": [
            {
              "title": "Airflow Intro",
              "url": "https://airflow.apache.org/docs/apache-airflow/stable/index.html",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Apache Airflow",
              "description": "Apache Airflow defines workflows as Directed Acyclic Graphs (DAGs) of tasks. Each task is an operator (e.g., `PythonOperator`, `BashOperator`, `KubernetesPodOperator`). Airflow schedules tasks, retries on failure, and provides a web UI for monitoring. It is widely adopted in data engineering and MLOps. However, Airflow has operational overhead (database, scheduler, workers) and can be less Python‑native than newer tools. For ML, you can use Airflow to orchestrate data validation, training jobs, and model deployment. Understanding DAG structure, dependencies, and sensors is key to building reliable pipelines.",
              "whatToSearch": "apache airflow ml pipeline dag",
              "resources": [
                {
                  "title": "DAGs",
                  "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Prefect or Dagster",
              "description": "Prefect and Dagster are modern workflow orchestration tools that prioritize developer experience. Prefect uses Python decorators (`@flow`, `@task`) and supports automatic retries, caching, and observability. Dagster focuses on data assets and lineage; tasks produce and consume assets that can be materialized and versioned. Both have better local development environments than Airflow, and they support dynamic workflows (where the DAG structure changes based on data). For ML, they are increasingly popular for orchestrating feature pipelines, training jobs, and model evaluation. Choosing between them depends on your team's preference and the need for asset‑centric vs. task‑centric orchestration.",
              "whatToSearch": "prefect dagster vs airflow ml",
              "resources": [
                {
                  "title": "Prefect",
                  "url": "https://www.prefect.io/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Task Dependencies & Retries",
              "description": "Task dependencies define the order of execution: task B runs only after task A succeeds. You can also set up conditional dependencies (e.g., run task C only if task B failed). Retries with exponential backoff handle transient failures (network timeouts, resource contention). Set a maximum number of retries and a delay between attempts. For ML tasks that may fail due to data issues, you might fail fast without retries. Task duration and success rate monitoring in the UI help identify bottlenecks. Good dependency design and retry policies make pipelines resilient and easier to debug.",
              "whatToSearch": "airflow task dependencies retries",
              "resources": [
                {
                  "title": "Airflow",
                  "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "ML Pipelines",
          "description": "ML pipelines go beyond workflow orchestration by providing specialized components for data ingestion, transformation, training, evaluation, and deployment. This topic covers Kubeflow Pipelines (KFP) for container‑based workflows on Kubernetes and TFX (TensorFlow Extended) for large‑scale TensorFlow pipelines. You will learn about components, artifact passing, and pipeline versioning and caching. By the end, you will be able to build reproducible, scalable ML pipelines that integrate with cloud storage and model registries.",
          "preparationIntro": {
            "intro": "ML pipelines run data prep, training, and deployment as containerized steps. Kubeflow Pipelines and TFX are production-grade options.",
            "points": [
              "Kubeflow Pipelines: container-based ML workflows on K8s.",
              "TFX: TensorFlow Extended for production ML pipelines."
            ]
          },
          "preparationSteps": [
            {
              "title": "Run a Kubeflow Pipelines example on a local cluster",
              "description": "Install Kubeflow Pipelines using minikube and the KFP standalone deployment. Use the KFP SDK (`pip install kfp`). Write a simple pipeline with two components: one that generates a random dataset and another that trains a trivial model (e.g., a mean predictor). Use `create_component_from_func` or a container component. Compile the pipeline to YAML and upload it to the KFP UI. Run the pipeline and inspect the logs and artifacts (e.g., the dataset and model files). This step gives you a practical introduction to containerized ML workflows on Kubernetes.",
              "whatToSearch": "kubeflow pipelines local minikube example",
              "resources": [
                {
                  "title": "KFP",
                  "url": "https://www.kubeflow.org/docs/components/pipelines/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Build a TFX pipeline with ExampleGen, Transform, Trainer, and Pusher",
              "description": "Install TFX (`pip install tfx`). Create a pipeline definition using the TFX CLI. Start with `ExampleGen` to ingest a CSV dataset. Add `Transform` to preprocess features (using `preprocessing_fn`). Add `Trainer` to train a Keras model. Add `Evaluator` to compute metrics, and `Pusher` to deploy the model to a serving directory. Run the pipeline locally with `tfx run create --pipeline-name my_pipeline`. Examine the output artifacts in the metadata store. This step shows how TFX enforces a structured, production‑ready pipeline with built‑in validation and schema evolution.",
              "whatToSearch": "tfx pipeline examplegen transform trainer",
              "resources": [
                {
                  "title": "TFX",
                  "url": "https://www.tensorflow.org/tfx",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Enable pipeline versioning and caching in Kubeflow or TFX",
              "description": "In KFP, create two pipeline versions by changing a component parameter (e.g., a learning rate). Run both versions. Observe that unchanged components (e.g., the data generation step) are cached and not re‑executed. In TFX, use the `Pipeline` constructor with `enable_cache=True`. Run the same pipeline twice; after the first run, subsequent runs should reuse cached outputs for steps that have the same inputs and code. Verify by checking execution logs. This step teaches you how to speed up iteration and reduce compute costs by avoiding redundant work.",
              "whatToSearch": "kubeflow tfx pipeline caching versioning",
              "resources": [
                {
                  "title": "KFP",
                  "url": "https://www.kubeflow.org/docs/components/pipelines/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "kubeflow pipelines tfx ml pipeline",
          "resources": [
            {
              "title": "Kubeflow",
              "url": "https://www.kubeflow.org/docs/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Kubeflow Pipelines (KFP)",
              "description": "Kubeflow Pipelines (KFP) runs ML workflows as container‑based steps on Kubernetes. Each component is a Docker container; components pass artifacts (datasets, models, metrics) via the metadata store. The KFP SDK allows you to define pipelines in Python. KFP integrates with MLflow, S3, and GCS. It is ideal for teams already using Kubernetes because it leverages cluster autoscaling and GPU scheduling. You can also use KFP with managed Kubernetes services (EKS, GKE, AKS). KFP supports pipeline versioning, caching, and recurring runs. For MLOps, it provides a scalable, cloud‑native platform for training and serving pipelines.",
              "whatToSearch": "kubeflow pipelines components artifacts",
              "resources": [
                {
                  "title": "KFP",
                  "url": "https://www.kubeflow.org/docs/components/pipelines/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "TFX (TensorFlow Extended)",
              "description": "TFX is Google's production ML platform, built around TensorFlow. It provides standard pipeline components: `ExampleGen` (data ingestion), `StatisticsGen` and `SchemaGen` (data validation), `Transform` (feature engineering), `Trainer`, `Evaluator`, and `Pusher`. Pipelines run on Apache Beam (local, Dataflow, Spark) and can be orchestrated by Airflow, Kubeflow, or Vertex AI Pipelines. TFX enforces data validation and schema evolution, catching training‑serving skew. It is best suited for large‑scale TensorFlow projects that require rigorous validation and reproducibility. The learning curve is steep, but the payoff is a robust, maintainable pipeline.",
              "whatToSearch": "tfx components pipeline tensorflow",
              "resources": [
                {
                  "title": "TFX",
                  "url": "https://www.tensorflow.org/tfx",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Pipeline Versioning & Caching",
              "description": "Pipeline versioning ensures that you can reproduce a pipeline execution exactly, including component code, parameters, and input data. Both KFP and TFX support versioning: you can tag pipeline runs with a version identifier. Caching reuses outputs of a component if its inputs (including code and parameters) have not changed. In KFP, caching is enabled by default for components that are deterministic. In TFX, you enable it with `enable_cache=True`. Caching dramatically reduces execution time and cost when you iterate on pipeline logic, because unchanged steps are skipped. Use versioning and caching together to maintain a reproducible, fast‑iterating pipeline.",
              "whatToSearch": "kubeflow tfx pipeline versioning caching",
              "resources": [
                {
                  "title": "KFP",
                  "url": "https://www.kubeflow.org/docs/components/pipelines/",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 7,
      "title": "Feature Stores & Data Versioning",
      "description": "Feature stores centralize feature definitions and ensure consistency between training and serving, while data versioning tools like DVC bring Git‑like versioning to large datasets and models. This section covers Feast (online/offline storage, feature registry, point‑in‑time correctness) and DVC (tracking data and models, data pipelines, experiments). By the end, you will be able to manage features and data versions reliably, enabling reproducible ML workflows and reducing training‑serving skew.",
      "topics": [
        {
          "title": "Feature Stores",
          "description": "A feature store centralizes feature definitions and serves them for both training (offline) and inference (online). It eliminates duplication and ensures consistency between the features used to train a model and the features available at prediction time. This topic covers Feast, a popular open‑source feature store. You will learn about online and offline storage, the feature registry for sharing definitions, and point‑in‑time correctness to prevent data leakage. By the end, you will be able to set up a feature store to power reliable ML systems.",
          "preparationIntro": {
            "intro": "Feature stores centralize feature definitions and serve them for training (offline) and inference (online). Feast is a popular open-source option.",
            "points": [
              "Online/offline: low-latency serving for inference; historical for training.",
              "Feature registry: define and share features across teams.",
              "Point-in-time correctness: prevent future data leakage in training."
            ]
          },
          "preparationSteps": [
            {
              "title": "Set up Feast and understand its core concepts",
              "description": "Install Feast (`pip install feast`). Initialize a new feature repository with `feast init my_feature_repo`. Read the `feature_store.yaml` and the `example_repo.py` to understand the structure: entities (e.g., `driver_id`), feature views (definitions of features), data sources (Parquet files), and the offline store. Run `feast apply` to register the feature definitions. Then, run `feast materialize-incremental` to load features into the online store. This step gives you a solid conceptual foundation before writing custom features.",
              "whatToSearch": "feast feature store concepts",
              "resources": [
                {
                  "title": "Feast",
                  "url": "https://feast.dev/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Build a custom feature view and serve features online",
              "description": "Create a new feature view that reads from a CSV file (or a database table). Define an entity and a feature view with a `source` and `tumbling_window`. Run `feast apply`. Then, materialize the features to an online store (Redis or DynamoDB). Write a small Python script that uses the Feast offline store to get training features (with point‑in‑time joins) and the online store to get inference features. This hands‑on step shows how the same feature definitions are used for both training and serving, ensuring consistency.",
              "whatToSearch": "feast custom feature view materialize",
              "resources": [
                {
                  "title": "Feast",
                  "url": "https://feast.dev/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Test point‑in‑time correctness with a toy dataset",
              "description": "Create a small dataset with event timestamps (e.g., user clicks and purchases). Define a feature view that uses a timestamp column. Generate training data by requesting features at specific points in time (e.g., `as_of_times`). Verify that the features returned are from events that occurred before the `as_of_time` (no future leakage). Then, retrieve the latest feature values for inference. Compare the two result sets to confirm they match the intended logic. This exercise illustrates why point‑in‑time correctness prevents the common ML pitfall of using future information during training.",
              "whatToSearch": "feast point in time correctness example",
              "resources": [
                {
                  "title": "Feast",
                  "url": "https://feast.dev/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "feast feature store ml training serving",
          "resources": [
            {
              "title": "Feast",
              "url": "https://feast.dev/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Online/Offline Storage",
              "description": "Feature stores provide two storage layers. The offline store (e.g., Parquet, BigQuery) holds historical feature snapshots used for training. It supports point‑in‑time joins to avoid data leakage. The online store (e.g., Redis, DynamoDB) holds the latest feature values for low‑latency inference. When you materialize features, you push computed values from the offline store to the online store. The same feature definitions are used for both, ensuring that the features used in training match those available during inference. Without a feature store, teams often compute features differently in training and serving, leading to training‑serving skew. Online/offline separation is a core pattern in production ML.",
              "whatToSearch": "feature store online offline training serving",
              "resources": [
                {
                  "title": "Feast",
                  "url": "https://feast.dev/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Feature Registry",
              "description": "The feature registry is a central catalog of feature definitions, including names, data types, transformation logic, and lineage. It acts as a single source of truth for all teams. Feast and other feature stores provide a declarative registry (e.g., Python files or YAML) that you version with Git. This registry prevents duplicate or inconsistent feature definitions across projects. It also documents features, making them discoverable. When a feature changes, the registry forces all downstream pipelines to update, maintaining consistency. Using a feature registry is essential for scaling feature engineering across multiple teams and models.",
              "whatToSearch": "feature registry feast definition",
              "resources": [
                {
                  "title": "Feast",
                  "url": "https://feast.dev/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Point-in-Time Correctness",
              "description": "Point‑in‑time correctness means that when you create a training dataset, you join features using only events that occurred before the target event’s timestamp. This prevents using future information, which would lead to overly optimistic performance estimates. Feast automatically supports point‑in‑time joins by allowing you to specify a `t` (timestamp) for each row in the training set. The offline store retrieves feature values as they were at that exact time. For inference, you retrieve the most recent values. Point‑in‑time correctness is one of the most valuable features of a feature store, as it eliminates a common source of data leakage and ensures that your offline evaluation mirrors online performance.",
              "whatToSearch": "point in time correctness feature store",
              "resources": [
                {
                  "title": "Feast",
                  "url": "https://feast.dev/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Data Version Control (DVC)",
          "description": "DVC (Data Version Control) brings Git‑like versioning to large datasets and models, enabling you to track changes, switch between versions, and collaborate. This topic covers tracking data and model files with `dvc add`, pushing/pulling to remote storage (S3, GCS), defining reproducible pipelines with `dvc run` and `dvc repro`, and using DVC Experiments for hyperparameter sweeps. By the end, you will be able to version large artifacts and create reproducible ML pipelines without storing heavy files in Git.",
          "preparationIntro": {
            "intro": "DVC adds Git-like versioning for data and models. Store large files in S3/GCS; track versions with dvc add and dvc push.",
            "points": [
              "Tracking: dvc add for data/models; dvc push/pull for remote storage.",
              "Pipelines: dvc run defines reproducible steps.",
              "Experiments: lightweight hyperparameter sweeps."
            ]
          },
          "preparationSteps": [
            {
              "title": "Initialize DVC and track a dataset",
              "description": "Install DVC (`pip install dvc`). In a Git repository, run `dvc init` to set up DVC. Add a large dataset file (e.g., a CSV) with `dvc add data.csv`. This creates a `data.csv.dvc` metadata file. Commit both the `.dvc` file and the Git changes. Then, set up a remote storage (e.g., an S3 bucket) with `dvc remote add myremote s3://mybucket/dvcstore`. Push the dataset to remote with `dvc push`. Now you can `git checkout` different commits, and `dvc checkout` will restore the corresponding dataset version. This step gives you the core workflow for versioning large files.",
              "whatToSearch": "dvc init add push remote",
              "resources": [
                {
                  "title": "DVC Docs",
                  "url": "https://dvc.org/doc",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Create a reproducible DVC pipeline",
              "description": "Write a Python script that preprocesses a dataset (e.g., cleans nulls, scales features) and saves a new file. Use `dvc run` to define a stage: `dvc run -n preprocess -d raw_data.csv -o processed_data.csv python preprocess.py`. Then create another stage for training a model: `dvc run -n train -d processed_data.csv -o model.pkl python train.py`. Define a `dvc.yaml` file that lists the stages. Run `dvc repro` to execute the pipeline. Change the preprocessing script, run `dvc repro` again, and notice that only the changed stage and its downstream dependencies are rerun. This step demonstrates how DVC pipelines provide reproducibility and incremental execution.",
              "whatToSearch": "dvc run pipeline repro",
              "resources": [
                {
                  "title": "DVC Docs",
                  "url": "https://dvc.org/doc",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Run DVC Experiments to tune hyperparameters",
              "description": "Take the training script from the previous step. Add hyperparameters as command‑line arguments (e.g., `--learning_rate`). Use `dvc exp run --set-param train.learning_rate=0.01` to run an experiment with that parameter. Repeat with different values. Use `dvc exp show` to compare the results (metrics and parameters). Use `dvc exp apply` to apply the best experiment to your workspace. Then, integrate with CML to report experiment results in a GitHub PR. This step introduces lightweight experiment tracking without cluttering Git history.",
              "whatToSearch": "dvc experiments hyperparameter tuning",
              "resources": [
                {
                  "title": "DVC Docs",
                  "url": "https://dvc.org/doc",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "dvc data version control ml",
          "resources": [
            {
              "title": "DVC Docs",
              "url": "https://dvc.org/doc",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Tracking Data & Models",
              "description": "DVC tracks large files by storing metadata in small `.dvc` files that you commit to Git. The actual content lives in a remote storage (S3, GCS, Azure Blob, or local). Commands: `dvc add` to start tracking, `dvc push` to upload to remote, `dvc pull` to download, and `dvc checkout` to switch versions. This keeps your Git repository small and fast while preserving full versioning of data and models. You can share the remote storage across a team. DVC also supports versioning directories and multiple file types. By using DVC, you can roll back to any previous dataset or model version, just like you do with code.",
              "whatToSearch": "dvc tracking data models",
              "resources": [
                {
                  "title": "DVC Docs",
                  "url": "https://dvc.org/doc",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Data Pipelines",
              "description": "DVC pipelines define reproducible workflows. Each stage is a command with inputs (`-d` for dependencies) and outputs (`-o` or `-O`). Stages can be defined in `dvc.yaml` for clarity. `dvc repro` runs the pipeline, skipping stages whose inputs haven't changed. This is similar to Makefiles but designed for data science. You can define pipelines for data ingestion, preprocessing, feature engineering, training, and evaluation. Because all dependencies and outputs are tracked, you can fully reproduce any experiment. DVC pipelines integrate with Git, so you version the pipeline definition alongside code. For large‑scale workflows, you can combine DVC with Airflow or Prefect for scheduling.",
              "whatToSearch": "dvc pipeline data science",
              "resources": [
                {
                  "title": "DVC Docs",
                  "url": "https://dvc.org/doc",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "DVC Experiments & Studio",
              "description": "DVC Experiments allow you to run hyperparameter sweeps and compare results without creating a new Git commit for every trial. Use `dvc exp run` to run a single experiment, optionally setting parameters via `--set-param`. `dvc exp show` displays a table of all experiments with their parameters and metrics. You can visualize results with `dvc plots` or DVC Studio (a hosted web UI). Experiments are stored in the Git repository but are lightweight. When you find a winning experiment, use `dvc exp apply` to commit its changes. This workflow is ideal for model exploration and hyperparameter tuning, keeping your commit history clean while still tracking all trials.",
              "whatToSearch": "dvc experiments studio",
              "resources": [
                {
                  "title": "DVC Docs",
                  "url": "https://dvc.org/doc",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 8,
      "title": "Packaging & Optimization",
      "description": "Packaging and optimization are critical steps for moving models from development to production. This section covers model packaging with BentoML and MLflow Models, including custom inference handlers for preprocessing and postprocessing. You will also learn model optimization techniques: ONNX Runtime for cross‑platform acceleration, quantization and pruning for smaller and faster models, and TensorRT for high‑performance GPU inference. By the end, you will be able to package any trained model into a deployable artifact and optimize it for latency and throughput.",
      "topics": [
        {
          "title": "Model Packaging",
          "description": "Model packaging wraps trained models and their inference logic (preprocessing, postprocessing) into a standard, portable format. This topic covers BentoML (which produces deployable Bentos that run as containers or servers), MLflow Models (a unified format with flavors for different frameworks, integrated with the model registry), and custom inference handlers (Python code that handles input parsing, model invocation, and output formatting). By the end, you will be able to package models for deployment across environments, ensuring consistency and scalability.",
          "preparationIntro": {
            "intro": "Model packaging wraps models in standard formats for deployment. BentoML and MLflow Models provide portable, scalable serving.",
            "points": [
              "BentoML: package models with inference logic for deployment.",
              "MLflow Models: standard format for PyTorch, scikit-learn, etc.",
              "Custom inference handlers: preprocessing/postprocessing logic."
            ]
          },
          "preparationSteps": [
            {
              "title": "Package a scikit‑learn model with BentoML",
              "description": "Train a simple scikit‑learn model (e.g., a random forest on Iris data). Save it with BentoML: `bentoml.sklearn.save_model('iris_classifier', model)`. Create a `service.py` file. Define a BentoML service class with a `@svc.api` decorator that takes input data, runs preprocessing (e.g., converting JSON to a DataFrame), calls the loaded model, and returns a prediction. Use `bentoml build` to package the service into a Bento. Run the Bento locally with `bentoml serve`. Send a test request using `curl`. This step gives you a complete workflow from training to a runnable API, demonstrating how BentoML simplifies model serving.",
              "whatToSearch": "bentoml sklearn model serving",
              "resources": [
                {
                  "title": "BentoML",
                  "url": "https://docs.bentoml.org/en/latest/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Save and load a PyTorch model with MLflow Models",
              "description": "Train a small PyTorch model. Use `mlflow.pytorch.log_model()` to log the model during a run. In another script, use `mlflow.pytorch.load_model()` to load the model back for inference. Experiment with different flavors: `mlflow.pyfunc.load_model` provides a unified interface. Register the model in the MLflow Model Registry and transition it to `Staging`. Then, use `mlflow models serve -m models:/my_model/Staging -p 1234` to start a local REST API. Send a test request. This step shows how MLflow Models provide a portable format and integrated serving, bridging experiment tracking and deployment.",
              "whatToSearch": "mlflow pytorch model serving",
              "resources": [
                {
                  "title": "MLflow Models",
                  "url": "https://mlflow.org/docs/latest/models.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Write a custom inference handler for TorchServe",
              "description": "Take a PyTorch model. Create a custom handler file (e.g., `custom_handler.py`) that defines `preprocess`, `inference`, and `postprocess` methods. For example, the handler might decode base64 images, resize them, run the model, and return class labels. Package the model and handler using `torch-model-archiver`. Start TorchServe with the model. Send a request and verify the output. This step teaches you to add domain‑specific logic (e.g., image transformations, text tokenization) to your inference pipeline, ensuring that the model works correctly with real‑world inputs.",
              "whatToSearch": "torchserve custom handler example",
              "resources": [
                {
                  "title": "TorchServe",
                  "url": "https://pytorch.org/serve/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "bentoml mlflow model packaging",
          "resources": [
            {
              "title": "BentoML",
              "url": "https://docs.bentoml.org/en/latest/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "BentoML",
              "description": "BentoML is a framework for packaging ML models into deployable units called Bentos. You define a service in Python with preprocessing and inference logic. BentoML then generates a Docker container or a server that exposes a REST API. Bentos can be deployed to Kubernetes, AWS Lambda, or run locally. BentoML supports many frameworks (PyTorch, TensorFlow, scikit‑learn) and handles batching, concurrency, and observability. It simplifies the transition from experimentation to production by letting you write inference code once and deploy anywhere. After this, you will be able to turn any trained model into a production‑ready API in minutes.",
              "whatToSearch": "bentoml model serving",
              "resources": [
                {
                  "title": "BentoML",
                  "url": "https://docs.bentoml.org/en/latest/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "MLflow Models",
              "description": "MLflow Models provide a standard format for packaging ML models. Each model has a `flavor` (e.g., `sklearn`, `pytorch`, `tensorflow`) that defines how to save and load it. The `mlflow.pyfunc` flavor offers a generic `predict` interface, making it easy to serve any model. You can log models during experiment runs, register them in the Model Registry, and then serve them via `mlflow models serve` or deploy to cloud platforms (SageMaker, Azure ML). MLflow Models also store dependencies and a conda environment, ensuring reproducibility. After this, you will be able to version and deploy models seamlessly from your experiment tracking system.",
              "whatToSearch": "mlflow models flavor",
              "resources": [
                {
                  "title": "MLflow Models",
                  "url": "https://mlflow.org/docs/latest/models.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Custom Inference Handlers",
              "description": "Custom inference handlers allow you to add preprocessing and postprocessing logic to your model serving. In TorchServe, a handler is a Python class with `initialize`, `preprocess`, `inference`, and `postprocess` methods. In BentoML, you write a service class with methods that handle input parsing and output formatting. Handlers are essential for production because raw model inputs often need transformation (e.g., resizing images, tokenizing text, scaling features). They also let you implement business logic like thresholding or multi‑model pipelines. After writing a custom handler, you package it together with the model. This practice keeps your model serving code organized and reusable.",
              "whatToSearch": "custom inference handler torchserve",
              "resources": [
                {
                  "title": "TorchServe",
                  "url": "https://pytorch.org/serve/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Model Optimization",
          "description": "Model optimization reduces inference latency and memory footprint. This topic covers ONNX Runtime for cross‑platform acceleration, quantization (e.g., INT8) and pruning to shrink models, and TensorRT for NVIDIA GPU optimization. You will learn to export models to ONNX, apply post‑training quantization, and use TensorRT to build high‑performance inference engines. By the end, you will be able to optimize models for edge devices, cloud servers, or high‑throughput environments.",
          "preparationIntro": {
            "intro": "Model optimization reduces size and latency. ONNX provides cross-platform acceleration; quantization and pruning shrink models.",
            "points": [
              "ONNX Runtime: cross-platform inference acceleration.",
              "Quantization and pruning: smaller, faster models.",
              "TensorRT: NVIDIA GPU optimization with graph fusion."
            ]
          },
          "preparationSteps": [
            {
              "title": "Export a PyTorch model to ONNX and run with ONNX Runtime",
              "description": "Train a simple PyTorch model (e.g., a CNN on MNIST). Export it to ONNX using `torch.onnx.export()`. Then, load the ONNX model with `onnxruntime.InferenceSession`. Run inference on a batch of inputs and measure latency. Compare with the original PyTorch model (e.g., using `timeit`). Experiment with different optimization levels (e.g., `graph_optimization_level=ORT_EXTENDED`). Also try converting a TensorFlow model to ONNX using `tf2onnx`. This step demonstrates how ONNX provides cross‑framework interoperability and can accelerate inference with minimal code changes.",
              "whatToSearch": "pytorch to onnx runtime inference",
              "resources": [
                {
                  "title": "ONNX",
                  "url": "https://onnx.ai/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Apply post‑training quantization to a TensorFlow model",
              "description": "Train a TensorFlow model (e.g., a simple CNN). Use the TensorFlow Lite converter to perform post‑training quantization: `converter = tf.lite.TFLiteConverter.from_keras_model(model); converter.optimizations = [tf.lite.Optimize.DEFAULT]; tflite_model = converter.convert()`. Save the quantized model and compare its file size with the original (FP32). Also, measure inference latency on a sample input. Optionally, try quantization‑aware training (QAT) using `tf.quantization.quantize_model`. This step shows you how to shrink model size by 4x (FP32 to INT8) while often maintaining most of the accuracy, which is crucial for edge deployment.",
              "whatToSearch": "tensorflow post training quantization",
              "resources": [
                {
                  "title": "ONNX Runtime",
                  "url": "https://onnxruntime.ai/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Optimize a model with TensorRT for GPU inference",
              "description": "Take the same PyTorch model (or an ONNX model). Install TensorRT and the `torch2trt` or `onnx-tensorrt` converter. Convert the model to a TensorRT engine. Run inference and measure the speedup compared to the original PyTorch model on an NVIDIA GPU. Also, try enabling FP16 mode for additional acceleration. Observe the trade‑off between optimization time (building the engine) and inference speed. Use `trtexec` to benchmark the engine. This step prepares you for deploying high‑throughput GPU inference, e.g., in real‑time recommendation systems or large‑scale image processing.",
              "whatToSearch": "tensorrt pytorch inference optimization",
              "resources": [
                {
                  "title": "TensorRT",
                  "url": "https://developer.nvidia.com/tensorrt",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "onnx quantization tensorrt model optimization",
          "resources": [
            {
              "title": "ONNX",
              "url": "https://onnx.ai/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "ONNX Runtime",
              "description": "ONNX (Open Neural Network Exchange) is an open format for ML models. ONNX Runtime is a cross‑platform inference engine that optimizes graph execution, fuses operations, and supports hardware acceleration (CPU, GPU, NPU). Export models from PyTorch, TensorFlow, scikit‑learn, and others to ONNX. Then run inference with ONNX Runtime, which often yields lower latency than the original framework. ONNX Runtime also supports quantization and execution providers (CUDA, OpenVINO, TensorRT). Use it for deployment flexibility and to avoid framework‑specific dependencies. After this, you will be able to accelerate inference across different hardware and frameworks.",
              "whatToSearch": "onnx runtime inference acceleration",
              "resources": [
                {
                  "title": "ONNX",
                  "url": "https://onnx.ai/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Quantization & Pruning",
              "description": "Quantization reduces model precision (e.g., FP32 → INT8), shrinking memory and accelerating inference. Post‑training quantization (PTQ) is simple and effective. Quantization‑aware training (QAT) fine‑tunes the model to adapt to lower precision, often yielding higher accuracy. Pruning removes unimportant weights or neurons, making the model sparse. Structured pruning (removing entire channels) can directly speed up inference. Tools like TensorFlow Model Optimization Toolkit and PyTorch’s `torch.quantization` implement these techniques. Trade‑off: slight accuracy loss for significant speed and memory gains. Use them when you need to deploy large models on edge devices or reduce cloud costs.",
              "whatToSearch": "quantization pruning model optimization",
              "resources": [
                {
                  "title": "ONNX",
                  "url": "https://onnx.ai/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "TensorRT & Graph Optimization",
              "description": "TensorRT is NVIDIA’s high‑performance inference optimizer for GPUs. It takes a trained model (from PyTorch, TensorFlow, or ONNX) and applies graph optimizations (layer fusion, constant folding, kernel auto‑tuning) and precision calibration (FP16, INT8). The output is a TensorRT engine that runs faster than the original framework. TensorRT supports dynamic batching and multiple execution contexts. Use it for real‑time inference in production GPU environments, such as video analytics, recommendation systems, and autonomous driving. Building the engine may take extra time, but the inference speedup is substantial, often 2–10x. After this, you will be able to squeeze maximum performance from NVIDIA GPUs.",
              "whatToSearch": "tensorrt graph optimization gpu inference",
              "resources": [
                {
                  "title": "TensorRT",
                  "url": "https://developer.nvidia.com/tensorrt",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    // =========================================================================
    // PHASE 3: DEPLOYMENT & MONITORING (Weeks 9-12)
    // =========================================================================
    {
      "section": 9,
      "title": "Model Serving",
      "description": "Model serving is the process of deploying trained models to production and handling inference requests. This section covers real‑time serving with TorchServe and Triton, including dynamic batching and load balancing. You will also learn batch inference using Spark, Ray, and cloud batch APIs, along with cost optimization. Retraining strategies include triggered (drift‑based) and scheduled retraining, as well as shadow deployment. Finally, you will explore LLM and GenAI Ops: prompt versioning, evaluation, RAG pipelines, and LLM‑specific monitoring. By the end, you will be able to choose and implement the right serving and retraining approach for any ML model.",
      "topics": [
        {
          "title": "Real-time Serving",
          "description": "Real‑time serving exposes models as low‑latency REST or gRPC APIs. This topic covers TorchServe (PyTorch‑native serving with handlers and dynamic batching), Triton Inference Server (multi‑framework, GPU‑optimized serving), and the concepts of dynamic batching and load balancing to maximize throughput. By the end, you will be able to deploy models for sub‑second inference in production environments.",
          "preparationIntro": {
            "intro": "Real-time serving exposes models as low-latency APIs. TorchServe and Triton are popular options for PyTorch and multi-framework serving.",
            "points": [
              "TorchServe: PyTorch model serving with REST/gRPC.",
              "Triton: NVIDIA multi-framework, high-performance inference.",
              "Dynamic batching: batch requests to improve GPU utilization."
            ]
          },
          "preparationSteps": [
            {
              "title": "Deploy a PyTorch model with TorchServe and test inference",
              "description": "Install TorchServe (`pip install torchserve torch-model-archiver`). Train or download a PyTorch model (e.g., ResNet‑18). Use `torch-model-archiver` to package the model with a custom handler that preprocesses images and postprocesses predictions. Place the `.mar` file in the `model_store` folder. Start TorchServe: `torchserve --start --model-store model_store --models my_model=my_model.mar`. Send a sample image via REST API (e.g., using `curl` to `http://localhost:8080/predictions/my_model`). Check the response. Then, enable dynamic batching by setting `batch_size=4` in the configuration. This step gives you a working real‑time inference server.",
              "whatToSearch": "torchserve deploy model rest api",
              "resources": [
                {
                  "title": "TorchServe",
                  "url": "https://pytorch.org/serve/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Run a multi‑framework model on Triton Inference Server",
              "description": "Install Triton Inference Server (using Docker: `docker pull nvcr.io/nvidia/tritonserver:24.01-py3`). Place an ONNX, TensorFlow, or PyTorch model in a model repository (e.g., `model_repository/onnx_model/1/model.onnx`). Start Triton: `docker run --gpus all -p 8000:8000 -v $(pwd)/model_repository:/models nvcr.io/nvidia/tritonserver:24.01-py3 tritonserver --model-repository=/models`. Use the Triton client library (e.g., `tritonclient`) to send inference requests and measure latency. Explore the HTTP and gRPC endpoints. This step shows how Triton serves models from different frameworks with GPU acceleration.",
              "whatToSearch": "triton inference server docker example",
              "resources": [
                {
                  "title": "Triton",
                  "url": "https://developer.nvidia.com/triton-inference-server",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Configure dynamic batching and load balancing for inference",
              "description": "Take the TorchServe deployment from the first step. Modify the `config.properties` to set `batch_size=8` and `max_batch_delay=100`. Run a load test by sending many concurrent requests (e.g., using `locust` or a simple Python script with `asyncio`). Observe how requests are batched and throughput increases. Then, deploy multiple replicas of the TorchServe container on Kubernetes and use a Service (ClusterIP or LoadBalancer) to distribute traffic. This step teaches you how to optimize GPU utilization and scale horizontally for real‑time serving.",
              "whatToSearch": "torchserve dynamic batching load balancing",
              "resources": [
                {
                  "title": "TorchServe",
                  "url": "https://pytorch.org/serve/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "torchserve triton real-time inference",
          "resources": [
            {
              "title": "TorchServe",
              "url": "https://pytorch.org/serve/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "TorchServe",
              "description": "TorchServe is the official serving engine for PyTorch models. You package a model with a handler (Python code for preprocessing and postprocessing) into a `.mar` file. TorchServe exposes REST and gRPC endpoints, supports dynamic batching, and can scale horizontally behind a load balancer. It integrates with Kubernetes via KServe. TorchServe also provides metrics (latency, throughput, batch size) for monitoring. For PyTorch‑heavy stacks, TorchServe is the simplest path to production inference.",
              "whatToSearch": "torchserve pytorch serving",
              "resources": [
                {
                  "title": "Documentation",
                  "url": "https://pytorch.org/serve/getting_started.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Triton Inference Server",
              "description": "Triton Inference Server (NVIDIA) supports multiple frameworks (PyTorch, TensorFlow, ONNX, TensorRT) in a single server. It offers dynamic batching, model concurrency, and GPU optimizations like TensorRT integration. Triton can manage multiple models simultaneously, load them on demand, and version them. It is widely used for high‑throughput GPU inference in production. Deploy Triton on Kubernetes with the NVIDIA GPU Operator for auto‑scaling. For multi‑framework environments, Triton is a powerful choice.",
              "whatToSearch": "triton inference server nvidia",
              "resources": [
                {
                  "title": "Triton",
                  "url": "https://developer.nvidia.com/triton-inference-server",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Dynamic Batching & Load Balancing",
              "description": "Dynamic batching combines multiple inference requests into a single batch to maximize GPU utilization. The server waits for a short time (max batch delay) to collect requests, then processes them together. This reduces overhead per request and increases throughput. Load balancing distributes requests across multiple model replicas (e.g., via Kubernetes Service or an API gateway). Configure health checks (liveness and readiness probes) to avoid sending traffic to unhealthy instances. Tune batch size and delay based on your latency and throughput goals. Dynamic batching and load balancing are essential for cost‑efficient, scalable serving.",
              "whatToSearch": "dynamic batching load balancing inference",
              "resources": [
                {
                  "title": "Triton",
                  "url": "https://developer.nvidia.com/triton-inference-server",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Batch Inference",
          "description": "Batch inference runs predictions on large datasets where sub‑second latency is not required. This topic covers distributed batch inference with Spark and Ray, using cloud batch APIs (Vertex AI, SageMaker Batch Transform), and cost optimization with spot instances and right‑sizing. By the end, you will be able to process millions of predictions efficiently and cost‑effectively.",
          "preparationIntro": {
            "intro": "Batch inference runs inference on large datasets without real-time latency requirements. Use Spark, Ray, or cloud batch APIs.",
            "points": [
              "Spark/Ray: distributed inference at scale.",
              "Cloud batch: Vertex AI, SageMaker batch transform.",
              "Cost optimization: spot instances, right-sizing."
            ]
          },
          "preparationSteps": [
            {
              "title": "Run distributed batch inference with Ray",
              "description": "Install Ray (`pip install ray`). Write a function that loads a model and runs inference on a batch of data. Use `ray.remote` to parallelize across many workers. Create a dataset of 10,000 samples. Measure the total inference time. Compare with a single‑process version. Use Ray Dashboard to monitor task distribution. Then, run Ray on a small cluster (e.g., using `ray start --head` and `ray start --address`). This step gives you hands‑on experience with distributed batch processing for ML.",
              "whatToSearch": "ray batch inference distributed python",
              "resources": [
                {
                  "title": "Ray Serve",
                  "url": "https://docs.ray.io/en/latest/serve/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Submit a batch prediction job to Vertex AI",
              "description": "On GCP, upload a trained model to Vertex AI Model Registry. Create a batch prediction job: specify the input location (e.g., a CSV file in Cloud Storage), output location, and machine type. Run the job and monitor its progress. After completion, download the results and verify the predictions. Compare the cost and time with running the same inference on a single VM. This step teaches you to leverage managed batch inference services that scale automatically.",
              "whatToSearch": "vertex ai batch predictions example",
              "resources": [
                {
                  "title": "Vertex AI",
                  "url": "https://cloud.google.com/vertex-ai/docs/predictions/batch-predictions",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Optimize batch inference cost with spot instances and right‑sizing",
              "description": "For a batch inference job that can tolerate interruptions, configure a cluster with spot instances (e.g., AWS EC2 Spot or GCP Preemptible VMs). Implement checkpointing to save intermediate results and resume after a preemption. Use a tool like `ray` or `spark` to automatically recover. Then, profile your batch job to find the optimal cluster size (number of workers) and instance type (CPU vs GPU). Measure cost per million predictions. This step teaches you to balance cost and throughput for large‑scale batch inference.",
              "whatToSearch": "spot instance batch inference cost optimization",
              "resources": [
                {
                  "title": "Ray",
                  "url": "https://docs.ray.io/en/latest/serve/index.html",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "batch inference ray spark vertex ai",
          "resources": [
            {
              "title": "Batch",
              "url": "https://cloud.google.com/vertex-ai/docs/predictions/batch-predictions",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Spark/Ray",
              "description": "Apache Spark and Ray are distributed computing frameworks for batch inference. Spark excels at SQL and DataFrame pipelines; you can run inference on each partition using a UDF. Ray provides a Python‑native way to parallelize inference with actors and tasks. Both can scale to thousands of nodes and handle massive datasets (e.g., terabytes). For batch inference, throughput matters more than latency. You can integrate them with data lakes (S3, GCS) and checkpoint results. Choose Spark if your data pipeline is already Spark‑based; choose Ray for Python‑heavy workloads and easier integration with ML libraries.",
              "whatToSearch": "spark ray batch inference",
              "resources": [
                {
                  "title": "Ray Serve",
                  "url": "https://docs.ray.io/en/latest/serve/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Cloud Batch APIs",
              "description": "Cloud providers offer managed batch inference services: Vertex AI Batch Predictions, SageMaker Batch Transform, and Azure ML Batch Endpoints. You upload a model, point to an input file in cloud storage, and the service runs inference in a serverless manner. These services handle autoscaling, fault tolerance, and logging. They are ideal for large, one‑off or scheduled batch jobs (e.g., monthly customer scoring). The cost is based on compute time and data volume. Using cloud batch APIs reduces operational overhead, letting you focus on model quality.",
              "whatToSearch": "vertex ai batch predictions sagemaker batch transform",
              "resources": [
                {
                  "title": "Vertex AI",
                  "url": "https://cloud.google.com/vertex-ai/docs/predictions/batch-predictions",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Cost vs. Throughput",
              "description": "Batch inference cost is driven by compute time and instance type. To reduce cost, use spot or preemptible instances for interruptible jobs, but implement checkpointing to resume after preemptions. Right‑size your cluster: too few workers will take too long, too many will waste money. Use auto‑scaling to adjust worker count dynamically. Compare the cost of different instance families (e.g., GPU vs CPU) for your model. For high‑throughput, a GPU may be cheaper per prediction if it reduces runtime significantly. Tools like `ray` and `spark` provide cost‑tracking. Always measure cost per million predictions and optimize accordingly.",
              "whatToSearch": "batch inference cost optimization spot instances",
              "resources": [
                {
                  "title": "Ray",
                  "url": "https://docs.ray.io/en/latest/serve/index.html",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Retraining Strategies",
          "description": "Models degrade over time due to data drift or changing user behavior. Retraining strategies automate model updates. This topic covers triggered retraining (drift‑based), scheduled retraining (periodic), and shadow deployment (safe validation of new models). By the end, you will be able to design a robust retraining pipeline that keeps production models accurate.",
          "preparationIntro": {
            "intro": "Models degrade over time. Retraining strategies automate when and how to update: triggered by drift or scheduled periodically.",
            "points": [
              "Triggered: retrain when drift or performance degradation is detected.",
              "Scheduled: periodic retraining (weekly, monthly) for evolving data.",
              "Shadow deployment: run new model in parallel without serving traffic."
            ]
          },
          "preparationSteps": [
            {
              "title": "Implement a drift‑triggered retraining pipeline with Evidently and Airflow",
              "description": "Set up Evidently AI to monitor data drift on production data. Write a script that checks drift for key features. If drift exceeds a threshold, the script triggers an Airflow DAG. The DAG pulls the latest data, retrains a model, evaluates it on a test set, and promotes it to staging if metrics improve. Use MLflow to log the new model and register it. Test by injecting a dataset with known drift. This step gives you a complete triggered retraining loop.",
              "whatToSearch": "drift triggered retraining airflow evidently",
              "resources": [
                {
                  "title": "Evidently AI",
                  "url": "https://docs.evidentlyai.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Set up scheduled retraining using a cron job or Airflow",
              "description": "Create a Python script that retrains a model on the latest data. Schedule it to run weekly using a cron job (or an Airflow DAG with `schedule_interval='@weekly'`). In the script, load the previous best model from the registry, train a new model on fresh data, compare performance, and update the production model only if the new model is better. Log metrics to MLflow. Run the script manually to verify. This step teaches you to automate periodic retraining, a simple but effective strategy for slowly evolving data.",
              "whatToSearch": "scheduled retraining cron airflow",
              "resources": [
                {
                  "title": "Airflow",
                  "url": "https://airflow.apache.org/docs/apache-airflow/stable/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Implement shadow deployment for a new model version",
              "description": "Deploy the current production model and a new candidate model as two separate services. Write a proxy that sends a copy of each request to the shadow model but returns only the production model’s response. Log both predictions, along with true labels (when available), to a database. Write a script to compare metrics (accuracy, latency, error rate) between the two. If the shadow model performs better, trigger a full canary deployment. Use KServe or Istio for traffic mirroring. This step shows how to safely validate new models before they receive live traffic.",
              "whatToSearch": "shadow deployment ml canary",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "ml retraining strategies drift triggered scheduled shadow",
          "resources": [
            {
              "title": "Evidently AI",
              "url": "https://docs.evidentlyai.com/",
              "type": "documentation"
            },
            {
              "title": "Airflow",
              "url": "https://airflow.apache.org/docs/apache-airflow/stable/index.html",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Triggered Retraining",
              "description": "Triggered retraining starts a training job when data drift or performance degradation is detected. Monitor input features (data drift) and model outputs (concept drift) using tools like Evidently AI. Set thresholds (e.g., Jensen‑Shannon distance > 0.05). When drift exceeds the threshold, trigger a pipeline that pulls fresh data, retrains, evaluates, and promotes the model if it outperforms the current one. This approach reduces unnecessary retraining and responds quickly to changes. Integrate with orchestration (Airflow, Kubeflow) and monitoring (Prometheus). Triggered retraining is ideal for fast‑changing environments like e‑commerce or finance.",
              "whatToSearch": "triggered retraining drift detection",
              "resources": [
                {
                  "title": "Evidently AI",
                  "url": "https://docs.evidentlyai.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Scheduled Retraining",
              "description": "Scheduled retraining runs at fixed intervals (e.g., daily, weekly). It is simpler than triggered retraining because you do not need drift detection. Use when data evolves slowly and predictably, or when drift detection is too complex to implement. The pipeline pulls the latest data, retrains, evaluates, and promotes if metrics improve. You can still add drift detection to skip retraining when there is no change. Scheduled retraining is easy to implement with cron, Airflow, or cloud schedulers. However, it may waste resources if data hasn’t changed. Combine with shadow deployment to safely roll out new models.",
              "whatToSearch": "scheduled retraining ml",
              "resources": [
                {
                  "title": "Airflow",
                  "url": "https://airflow.apache.org/docs/apache-airflow/stable/index.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Shadow Deployment",
              "description": "Shadow deployment runs a new model version in parallel with the current production model. The shadow model receives copies of live requests but its predictions are not returned to clients. Instead, you log its outputs and compare them to the production model’s outputs. Use shadow deployments to validate candidate models on real traffic without risk. Compare metrics like accuracy (if you have true labels later), latency, and error rates. If the shadow model performs better, you can promote it to production (via canary rollout). Shadow deployment is a critical safety mechanism for high‑stakes models.",
              "whatToSearch": "shadow deployment ml model validation",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "LLM & GenAI Ops",
          "description": "LLM and GenAI Ops extend MLOps to generative models. This topic covers prompt versioning (tracking changes to prompts), LLM evaluation (accuracy, safety, latency), RAG pipelines (retrieval, context, generation), and LLM‑specific monitoring (token usage, safety scores). By the end, you will be able to operate large language models in production.",
          "preparationIntro": {
            "intro": "LLM and GenAI Ops extend MLOps for generative models. Version prompts, evaluate accuracy and safety, run RAG pipelines, and monitor LLM-specific metrics.",
            "points": [
              "Prompt versioning: track and deploy prompt changes.",
              "LLM evaluation: accuracy, safety, latency.",
              "RAG pipelines: retrieval, context, and generation.",
              "LLM monitoring: token usage, latency, safety scores."
            ]
          },
          "preparationSteps": [
            {
              "title": "Version and A/B test prompts using LangSmith",
              "description": "Sign up for LangSmith. Log a prompt template (e.g., a system message) as a versioned entity. Write a script that fetches the prompt by version and calls an LLM. Then, create a second prompt version. Use LangSmith’s A/B testing feature to send a fraction of traffic to the new prompt and compare metrics (e.g., user feedback, correctness). This step gives you hands‑on experience with prompt versioning and experimentation.",
              "whatToSearch": "langsmith prompt versioning ab test",
              "resources": [
                {
                  "title": "LangSmith",
                  "url": "https://smith.langchain.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Build an LLM evaluation pipeline with automated safety checks",
              "description": "Create a set of test prompts covering core capabilities and safety risks (e.g., harmful instructions). Run the prompts through an LLM and capture outputs. Write a scoring function using a rubric (e.g., `LLM‑as‑a‑judge` with GPT‑4). Also integrate a content moderation API (e.g., OpenAI Moderation) to flag unsafe outputs. Store results in a database and generate a report. Automate this evaluation in CI so that every prompt change triggers a run. This step teaches you to measure quality and safety systematically.",
              "whatToSearch": "llm evaluation automated safety",
              "resources": [
                {
                  "title": "LangSmith",
                  "url": "https://smith.langchain.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Operationalize a RAG pipeline with monitoring for retrieval quality",
              "description": "Build a RAG pipeline using LangChain: ingest a document corpus into a vector store (e.g., Chroma), and create a retrieval chain. Log each query: the retrieved chunks, the generated answer, and the latency. Write a script to compute retrieval metrics (e.g., recall@k, MRR) on a test set. Also monitor the retrieval hit rate in production. Use this pipeline in a simple API and collect logs. This step shows you how to run and observe RAG in production.",
              "whatToSearch": "rag pipeline monitoring langchain",
              "resources": [
                {
                  "title": "LangChain",
                  "url": "https://python.langchain.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Set up LLM monitoring for token usage and safety",
              "description": "Deploy an LLM API (e.g., using vLLM or a cloud endpoint). Use a proxy (e.g., LangSmith or custom middleware) to log each request: prompt tokens, completion tokens, total tokens, latency (time to first token and total), and safety scores from a moderation model. Push these metrics to Prometheus and create a Grafana dashboard. Set up alerts for cost spikes (e.g., >$100/hour) and safety threshold breaches (e.g., unsafe output detected). Test by sending normal and adversarial requests. This step prepares you to monitor LLMs in production, controlling cost and ensuring safety.",
              "whatToSearch": "llm monitoring token usage safety",
              "resources": [
                {
                  "title": "LangSmith",
                  "url": "https://smith.langchain.com/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "llm genai ops prompt versioning rag",
          "resources": [
            {
              "title": "LangSmith",
              "url": "https://smith.langchain.com/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Prompt Versioning",
              "description": "Prompts are a critical part of LLM applications and should be versioned like code. Use tools like LangSmith, Weights & Biases Prompts, or simply Git to track changes to system prompts, few‑shot examples, and templates. Each version can be tied to evaluation metrics. A/B test prompt variants by sending a fraction of traffic to each and measuring user satisfaction or task completion. Prompt versioning enables rollback, reproducibility, and collaborative improvement. Without versioning, it is impossible to know which prompt caused a behavior change.",
              "whatToSearch": "prompt versioning langsmith",
              "resources": [
                {
                  "title": "LangSmith",
                  "url": "https://smith.langchain.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "LLM Evaluation",
              "description": "LLM evaluation measures accuracy (on ground‑truth tests), safety (moderation scores), and latency. Use benchmarks (MMLU, HELM) or custom test sets. For open‑ended tasks, use `LLM‑as‑a‑judge` with a rubric. Integrate content moderation APIs to flag harmful outputs. Run evaluations in CI before deployment. LLM evaluation is harder than classical ML because outputs are nondeterministic. Use multiple metrics (e.g., BLEU for translation, ROUGE for summarization, human evaluation for conversational quality). A good evaluation pipeline is essential for shipping reliable LLM applications.",
              "whatToSearch": "llm evaluation metrics",
              "resources": [
                {
                  "title": "LangSmith",
                  "url": "https://smith.langchain.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "RAG Pipelines",
              "description": "RAG (Retrieval‑Augmented Generation) pipelines retrieve relevant documents, build context, and pass them to an LLM. Operationalizing RAG requires versioning the retrieval logic, chunking strategy, embedding model, and prompt. Monitor retrieval quality (hit rate, recall@k) and generation latency. Use LangChain or LlamaIndex to build the pipeline. In production, you need to scale the vector store and handle document updates. Log each query’s retrieved chunks and the generated answer for debugging and improvement. RAG is a common pattern for grounding LLMs in proprietary data.",
              "whatToSearch": "rag pipeline production",
              "resources": [
                {
                  "title": "LangChain",
                  "url": "https://python.langchain.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "LLM-Specific Monitoring",
              "description": "LLM monitoring tracks token usage (cost), latency (time to first token, total), safety scores (content moderation), and output quality. Use tools like LangSmith, Datadog, or custom Prometheus exporters. Alert on cost spikes (e.g., > $100/hour), excessive latency (p99 > 2s), or repeated safety violations. Also monitor for prompt injection and jailbreak attempts. LLM monitoring is critical because LLMs are expensive and can generate harmful content. Combine with standard infrastructure monitoring (CPU, memory, network) for a complete picture.",
              "whatToSearch": "llm monitoring token usage safety",
              "resources": [
                {
                  "title": "LangSmith",
                  "url": "https://smith.langchain.com/",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 10,
      "title": "Monitoring & Observability",
      "description": "Monitoring and observability are critical for maintaining ML systems in production. This section covers ML‑specific monitoring: data and concept drift detection, model performance tracking, and alerting with incident response. You will also learn system observability using Prometheus, Grafana, centralized logging (ELK, Loki), and distributed tracing (OpenTelemetry). By the end, you will be able to detect degradation, troubleshoot issues, and ensure reliable operation of your ML services.",
      "topics": [
        {
          "title": "ML Monitoring (Drift)",
          "description": "ML monitoring focuses on detecting changes in data distributions (data drift) and in the relationship between inputs and outputs (concept drift). It also tracks model performance when ground‑truth labels become available. This topic covers statistical drift detection, performance metric monitoring, and setting up alerts with runbooks. By the end, you will be able to build a drift‑aware monitoring system that triggers retraining or alerts before performance degrades significantly.",
          "preparationIntro": {
            "intro": "ML monitoring detects data drift (input distribution change) and concept drift (input-output relationship change). Evidently AI and custom metrics help.",
            "points": [
              "Data drift: input distribution changes over time.",
              "Concept drift: relationship between inputs and outputs changes.",
              "Performance: track accuracy, precision, recall when labels are available."
            ]
          },
          "preparationSteps": [
            {
              "title": "Detect data and concept drift with Evidently AI",
              "description": "Install Evidently AI (`pip install evidently`). Load a reference dataset (e.g., training data) and a current production dataset. Use the `DataDriftPreset` to compute drift statistics for each feature (e.g., Kolmogorov‑Smirnov statistic, population stability index). For concept drift, compare model predictions against ground‑truth labels (if available) using the `ModelDriftPreset`. Generate an HTML report and visualize drift scores. Integrate this check into a scheduled pipeline (e.g., daily) and log drift metrics to a dashboard. This step gives you hands‑on experience with the most common drift detection tools.",
              "whatToSearch": "evidently ai data drift concept drift example",
              "resources": [
                {
                  "title": "Evidently AI",
                  "url": "https://docs.evidentlyai.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Track model performance metrics with delayed labels",
              "description": "Assume your model produces predictions, but ground‑truth labels arrive after a delay (e.g., customer churn is confirmed a week later). Implement a job that joins predictions with true labels and computes metrics (accuracy, precision, recall, AUC) over rolling windows. Use Evidently AI's `ClassificationPreset` or custom code. Store the metrics in a time‑series database (Prometheus) and visualize them over time. Set up a baseline (e.g., metrics from validation set) and alert when performance drops below a threshold. This step teaches you to monitor performance even when labels are not immediate.",
              "whatToSearch": "ml performance monitoring delayed labels",
              "resources": [
                {
                  "title": "Evidently AI",
                  "url": "https://docs.evidentlyai.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Set up alerting and incident response for drift and performance degradation",
              "description": "Using the drift and performance metrics from the previous steps, define alert rules. For example: if drift score > 0.1 for any feature, send a warning; if accuracy drops below 0.75 for two consecutive windows, send a critical alert. Configure Prometheus Alertmanager (or a similar tool) to send notifications to Slack, PagerDuty, or email. Write a runbook that describes the response steps: investigate the cause, roll back to a previous model version if necessary, trigger a retraining pipeline, or escalate to the data science team. Test by injecting artificial drift and verifying alerts. This step prepares you for production incident management.",
              "whatToSearch": "ml drift alerting incident response runbook",
              "resources": [
                {
                  "title": "Prometheus",
                  "url": "https://prometheus.io/docs/alerting/latest/alertmanager/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "ml drift monitoring evidently ai",
          "resources": [
            {
              "title": "Explaining Drift",
              "url": "https://evidentlyai.com/blog/machine-learning-monitoring-data-drift-detection",
              "type": "article"
            }
          ],
          "subtopics": [
            {
              "title": "Data & Concept Drift",
              "description": "Data drift occurs when the distribution of input features changes over time—for example, if your e‑commerce site starts attracting a younger demographic. Concept drift happens when the relationship between inputs and outputs changes, such as when user preferences for product recommendations shift. You can detect drift using statistical tests like the Kolmogorov‑Smirnov test, Population Stability Index (PSI), or Wasserstein distance, as well as machine learning‑based detectors. Tools like Evidently AI automate this process and provide clear visualizations. When you detect drift, you may need to retrain the model, update features, or investigate the data pipeline. Without regular drift monitoring, models degrade silently, harming user experience and business metrics. By mastering drift detection, you will catch problems early and keep your models accurate over time.",
              "whatToSearch": "data drift concept drift detection",
              "resources": [
                {
                  "title": "Evidently AI",
                  "url": "https://docs.evidentlyai.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Model Performance monitoring",
              "description": "When ground‑truth labels become available—after a delay or through human review—you should compute performance metrics such as accuracy, precision, recall, F1, and AUC. Compare these against baseline metrics from your validation set. Use rolling windows to detect gradual degradation over time. For classification tasks, also monitor confusion matrices per class; for regression, track MAE, RMSE, and R². Performance monitoring confirms whether drift has actually impacted model quality and helps you decide when to retrain. Integrate these metrics into your dashboards (like Grafana) and alerting system. This practice ensures that you are not just detecting changes but also verifying their real‑world impact, giving you confidence in your production models.",
              "whatToSearch": "ml performance metrics monitoring",
              "resources": [
                {
                  "title": "Evidently AI",
                  "url": "https://docs.evidentlyai.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Alerting & Incident Response",
              "description": "Alerting notifies you when drift or performance degradation exceeds predefined thresholds. Use tools like Prometheus Alertmanager, Grafana Alerting, or cloud services such as AWS CloudWatch and GCP Monitoring. Define different severity levels: a warning might indicate drift detected but performance still acceptable, while a critical alert could mean accuracy has dropped by more than 5%. For each alert, create a runbook that outlines investigation steps, possible root causes, and mitigation actions such as rolling back to a previous model version, triggering a retraining pipeline, or updating features. Integrate alerts with on‑call rotations using PagerDuty or Opsgenie to ensure 24/7 coverage. Avoid alert fatigue by tuning thresholds carefully and aggregating related alerts. Good alerting is the difference between proactive maintenance and constant firefighting.",
              "whatToSearch": "ml alerting incident response runbook",
              "resources": [
                {
                  "title": "Prometheus",
                  "url": "https://prometheus.io/docs/alerting/latest/alertmanager/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "System Observability",
          "description": "System observability tracks the health of your infrastructure and services. This topic covers metrics collection with Prometheus (CPU, memory, latency, throughput), building dashboards with Grafana, centralized logging with ELK or Loki, and distributed tracing with OpenTelemetry. You will also learn to define Service Level Objectives (SLOs) and error budgets. By the end, you will have a complete observability stack to monitor your ML inference and training systems.",
          "preparationIntro": {
            "intro": "System observability tracks infra health: CPU, memory, latency, throughput. Prometheus + Grafana is the standard stack.",
            "points": [
              "Prometheus: scrape metrics from services and exporters.",
              "Grafana: dashboards and alerts.",
              "Logging: ELK or Loki for centralized logs.",
              "Tracing: OpenTelemetry for distributed request tracing."
            ]
          },
          "preparationSteps": [
            {
              "title": "Set up Prometheus to scrape metrics from a model service",
              "description": "Install Prometheus (using Docker or binary). Configure a `prometheus.yml` file with scrape targets for your model inference service (if it exposes a `/metrics` endpoint) and for node exporters. Run Prometheus and verify that targets are up. Use PromQL to query CPU usage and request latency. Add a job to scrape metrics from a custom endpoint (e.g., `model_inference_latency_seconds`). Export these metrics from your service using a Prometheus client library. This step gives you a running metrics collection system.",
              "whatToSearch": "prometheus scrape metrics custom endpoint",
              "resources": [
                {
                  "title": "Prometheus",
                  "url": "https://prometheus.io/docs/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Build a Grafana dashboard for model inference metrics",
              "description": "Install Grafana (Docker or binary). Connect it to your Prometheus data source. Create a dashboard with panels for: request latency (p50, p95, p99), request throughput (requests per second), error rate (HTTP 5xx), and GPU utilization (if using GPU). Use variables to filter by model version or environment. Add alert rules for high latency (>200ms p99) and high error rate (>1%). Test by generating load on your model service. This step teaches you to visualize and alert on production metrics.",
              "whatToSearch": "grafana prometheus dashboard ml inference",
              "resources": [
                {
                  "title": "Prometheus & Grafana",
                  "url": "https://prometheus.io/docs/visualization/grafana/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Implement centralized logging with Loki and structured logging",
              "description": "Set up Loki (with Docker) and Promtail to collect logs. Configure your model service to output logs in JSON format (structured logging) with fields like `timestamp`, `level`, `model_version`, `request_id`, `latency_ms`, `prediction`. Use Grafana Explore to query logs by `model_version` or `level=error`. Create a dashboard that shows error logs alongside metrics. This step gives you the ability to correlate metrics with detailed logs for debugging.",
              "whatToSearch": "loki structured logging ml",
              "resources": [
                {
                  "title": "Loki",
                  "url": "https://grafana.com/oss/loki/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Add distributed tracing with OpenTelemetry for inference requests",
              "description": "Instrument your model service with OpenTelemetry. Create spans for each stage: request parsing, feature retrieval, model inference, postprocessing. Export traces to a collector (e.g., Jaeger). In Jaeger, trace a single request to see the breakdown of latency by stage. Use this to identify bottlenecks (e.g., slow feature store calls). Also, set up an SLO for inference latency: define a target (e.g., 99% of requests under 100ms) and track the error budget. This step adds deep visibility into request flows and helps you meet reliability goals.",
              "whatToSearch": "opentelemetry tracing ml inference",
              "resources": [
                {
                  "title": "OpenTelemetry",
                  "url": "https://opentelemetry.io/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "prometheus grafana ml observability",
          "resources": [
            {
              "title": "Prometheus & Grafana",
              "url": "https://prometheus.io/docs/visualization/grafana/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Metrics Collection",
              "description": "Prometheus scrapes metrics from services and exporters such as node_exporter for host metrics and cAdvisor for containers. The metrics it collects include CPU usage, memory consumption, request latency, request throughput, error rates, and GPU utilization. You can also expose custom metrics from your own inference service, like `inference_latency_seconds` and `model_version`, using a Prometheus client library. Use PromQL (Prometheus Query Language) to query and aggregate these metrics over time. Prometheus is pull‑based, meaning it scrapes endpoints at regular intervals, which simplifies configuration and reduces the risk of overwhelming your services. It has become the de facto standard for cloud‑native monitoring. You will integrate Prometheus with Grafana for visualization and with Alertmanager for alerts, forming a complete monitoring stack.",
              "whatToSearch": "prometheus metrics collection",
              "resources": [
                {
                  "title": "Prometheus",
                  "url": "https://prometheus.io/docs/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Dashboards",
              "description": "Grafana connects to Prometheus and other data sources to create interactive dashboards. You can build panels that display request latency histograms (p50, p95, p99), request throughput in requests per second, error rates (ratio of 5xx responses), and resource usage (CPU, memory, GPU). Use dashboard variables to filter by environment, model version, or pod, making your dashboards reusable and dynamic. You can also set up alert rules directly in Grafana or via Alertmanager, triggering notifications when metrics exceed thresholds. Dashboards help you quickly identify anomalies, compare performance across model versions, and share system health with stakeholders. A well‑designed dashboard is often the first place you look when something goes wrong.",
              "whatToSearch": "grafana dashboards ml",
              "resources": [
                {
                  "title": "Prometheus & Grafana",
                  "url": "https://prometheus.io/docs/visualization/grafana/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Centralized Logging",
              "description": "Centralized logging aggregates logs from all your services into a single place, enabling fast search and correlation. The ELK stack (Elasticsearch, Logstash, Kibana) is a classic choice, while Loki (paired with Grafana) is a newer, lighter alternative. To make logs queryable, use structured logging in JSON format, including fields such as `request_id`, `model_version`, `latency_ms`, and `user_id`. With centralized logging, you can search for all errors related to a specific model version or trace a particular user's request across services. You can also integrate logging with your alerting system to trigger notifications when error rates spike. Centralized logging complements metrics and distributed tracing, providing detailed, event‑level information that is essential for debugging complex issues.",
              "whatToSearch": "centralized logging ml loki elk",
              "resources": [
                {
                  "title": "Loki",
                  "url": "https://grafana.com/oss/loki/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Distributed Tracing & SLOs",
              "description": "Distributed tracing, using tools like OpenTelemetry and Jaeger, shows the complete path of a request as it travels across multiple services. For an ML inference request, you can trace from the API gateway to the feature store, then to the model service, and finally to any postprocessing steps. Each stage is represented as a span, and you can see how long each span takes, helping you identify latency bottlenecks. You can also define Service Level Objectives (SLOs), such as \"99% of inference requests must complete within 100ms.\" The error budget is the allowed amount of unreliability (100% − SLO). Use SLOs to prioritize reliability work and decide when to stop releasing new features. Integrating tracing with dashboards and alerting helps you maintain your SLOs and gives you deep visibility into your system's performance.",
              "whatToSearch": "distributed tracing ml slo",
              "resources": [
                {
                  "title": "OpenTelemetry",
                  "url": "https://opentelemetry.io/",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 11,
      "title": "Scalable K8s Infrastructure",
      "description": "This section covers advanced production patterns for running ML workloads on Kubernetes. You will learn to deploy models using KServe and Seldon Core, perform canary rollouts, and serve multiple models efficiently. You will also explore auto‑scaling strategies with Horizontal Pod Autoscaler (HPA) and KEDA, cost optimization with Kubecost, and using spot instances for interruptible workloads. By the end, you will be able to build scalable, cost‑efficient, and resilient ML serving infrastructure on Kubernetes.",
      "topics": [
        {
          "title": "Model Serving on Kubernetes",
          "description": "Kubernetes provides a powerful platform for deploying ML models at scale using cloud‑native patterns. This topic covers KServe and Seldon Core, which offer custom resources (InferenceService) to manage model serving. You will learn to deploy models, configure canary rollouts for safe updates, and serve multiple models from the same cluster. By the end, you will be able to run production‑grade model serving with declarative configuration, autoscaling, and traffic splitting.",
          "preparationIntro": {
            "intro": "KServe and Seldon Core provide Kubernetes CRDs for ML serving. Deploy models as InferenceService; scale and traffic-split with declarative config.",
            "points": [
              "KServe/Seldon: InferenceService CRD, autoscaling, traffic splitting.",
              "Canary: gradual rollout of new model versions.",
              "Multi-model serving: run multiple models in one cluster."
            ]
          },
          "preparationSteps": [
            {
              "title": "Deploy a model with KServe as an InferenceService",
              "description": "Install KServe on your Kubernetes cluster (e.g., using the official manifests or Helm). Prepare a simple model (e.g., a scikit‑learn model) and upload it to a storage bucket (S3, GCS). Create an `InferenceService` YAML manifest specifying the model URI, runtime (e.g., `sklearnserver`), and resource limits. Apply the manifest with `kubectl apply -f inference.yaml`. Verify that the service becomes ready, then access the model endpoint via the cluster’s ingress or port‑forward. Test inference with a `curl` request. This step gives you hands‑on experience with declarative model serving on Kubernetes.",
              "whatToSearch": "kserve inference service deployment",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Perform a canary rollout with traffic splitting",
              "description": "Deploy a second version of your model (e.g., `my-model:v2`) using the same `InferenceService` but with a different storage path. In the `InferenceService` manifest, add a `canary` field or use the `predictor` revision pattern to split traffic, e.g., 90% to v1 and 10% to v2. Apply the updated manifest. Monitor metrics like latency and error rate using Prometheus and Grafana. After verifying that the canary is stable, gradually shift more traffic to v2 until it serves 100%. Finally, remove the old version. This step teaches you how to safely roll out new models with minimal risk.",
              "whatToSearch": "kserve canary deployment traffic split",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Serve multiple models from a single InferenceService",
              "description": "KServe supports multi‑model serving via the `ModelSpec` field. Prepare two different models (e.g., a classifier and a regressor) and store them in separate directories in your bucket. Create an `InferenceService` that defines both models under a `models` list. Deploy it. Then, send inference requests with a `model‑name` header or path parameter to route to the specific model. Monitor resource usage (CPU, memory) for each model. Also try loading and unloading models on the fly using the KServe model repository API. This step shows how to reduce overhead by sharing a single serving pod across multiple models.",
              "whatToSearch": "kserve multi model serving",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "kserve seldon kubernetes ml serving",
          "resources": [
            {
              "title": "KServe",
              "url": "https://kserve.github.io/website/latest/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "KServe / Seldon Core",
              "description": "KServe and Seldon Core are Kubernetes‑native platforms for model serving. They provide custom resource definitions (CRDs) like `InferenceService` (KServe) or `SeldonDeployment` (Seldon). You define the model URI, runtime (e.g., `sklearnserver`, `torchserve`, `triton`), resource limits, and autoscaling configuration. The platform then creates the necessary deployments, services, and ingress rules automatically. It supports advanced features such as canary rollouts, A/B testing, and multi‑model serving. Both integrate with Istio for traffic management and with Prometheus for monitoring. Using KServe or Seldon Core allows you to treat model serving as declarative infrastructure, making it easier to scale, update, and operate in production.",
              "whatToSearch": "kserve seldon core inference service",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Canary Deployments",
              "description": "Canary deployments reduce the risk of releasing a new model version by gradually routing a small percentage of live traffic to the candidate version. You start with, say, 10% of requests going to the new model and monitor key metrics such as latency, error rate, and business KPIs. If the metrics remain healthy, you increase the traffic percentage incrementally. If problems arise, you immediately roll back by routing 100% traffic to the old version. KServe supports this via traffic splitting in the `InferenceService` spec. You can also use Istio’s destination rules for more fine‑grained control. Canary deployments are a best practice for production ML because they limit the blast radius of a bad model and give you confidence before full rollout.",
              "whatToSearch": "ml canary deployment kubernetes",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Multi-Model Serving",
              "description": "Multi‑model serving allows you to host several models within the same inference service or cluster. This reduces infrastructure overhead, simplifies management, and improves resource utilization. KServe supports multi‑model serving by letting you define a list of models under a single `InferenceService`. Each model has its own storage path and can be loaded on demand. The service routes requests to the appropriate model based on a header (e.g., `model‑name`) or URL path. You can also dynamically load or unload models using the model repository API. For high‑throughput scenarios, consider using Triton Inference Server as the runtime, which is optimized for multi‑model and GPU‑shared environments. Multi‑model serving is ideal for A/B tests, model‑per‑tenant, or when you have many small models.",
              "whatToSearch": "multi model serving kserve triton",
              "resources": [
                {
                  "title": "KServe",
                  "url": "https://kserve.github.io/website/latest/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Auto-scaling & Cost Efficiency",
          "description": "Auto‑scaling helps you handle variable load while controlling costs. This topic covers Horizontal Pod Autoscaler (HPA) for scaling based on CPU/memory or custom metrics, and KEDA for event‑driven scaling (e.g., from message queues). You will also learn to use Kubecost to analyze and optimize Kubernetes spending, and to leverage spot instances and right‑sizing for further savings. By the end, you will be able to build serving systems that automatically adapt to traffic and minimize cloud costs.",
          "preparationIntro": {
            "intro": "Auto-scaling scales inference pods based on load. HPA scales on CPU/memory; KEDA scales on queue length. Kubecost tracks costs.",
            "points": [
              "HPA: scale on CPU, memory, or custom metrics.",
              "KEDA: event-driven scaling (Kafka, RabbitMQ).",
              "Kubecost: cost visibility and optimization.",
              "Spot instances & right-sizing: reduce infrastructure spend."
            ]
          },
          "preparationSteps": [
            {
              "title": "Configure HPA for an inference Deployment",
              "description": "Deploy a model service with a `Deployment` that includes resource requests and limits. Create a HorizontalPodAutoscaler resource that targets that deployment. Set `minReplicas=1`, `maxReplicas=10`, and target CPU utilization to 70%. Generate load using a tool like `hey` or `wrk` to simulate increasing request traffic. Watch the number of replicas scale up using `kubectl get hpa -w`. After the load stops, observe the scale‑down (with a cool‑down period). For custom metrics (e.g., requests per second), configure Prometheus and use the `custom.metrics.k8s.io` API. This step teaches you how to scale your inference pods automatically based on real‑time demand.",
              "whatToSearch": "kubernetes hpa inference custom metrics",
              "resources": [
                {
                  "title": "HPA",
                  "url": "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Implement KEDA for queue‑based scaling",
              "description": "Install KEDA on your cluster using Helm or YAML manifests. Deploy a Kafka or RabbitMQ queue and a consumer application (e.g., a batch inference worker). Create a `ScaledObject` that defines the trigger (e.g., `kafka` with topic and consumer group) and scaling parameters: min/max replicas and a target queue length (e.g., 10 messages per pod). Produce messages to the queue and observe the worker pods scaling up. When the queue drains, pods scale back down to zero. This step demonstrates event‑driven autoscaling, which is ideal for batch or asynchronous inference workloads.",
              "whatToSearch": "keda kafka scaling kubernetes",
              "resources": [
                {
                  "title": "KEDA",
                  "url": "https://keda.sh/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Analyze and optimize costs with Kubecost",
              "description": "Install Kubecost (using Helm) on your cluster. After setup, explore the dashboard to see cost allocation by namespace, deployment, and label. Identify pods with high cost relative to their usage. Look for over‑provisioned resources (e.g., CPU requests much higher than actual usage) or idle pods. Use Kubecost’s recommendations to adjust resource requests and limits. Also, enable savings insights to find opportunities for spot instances or right‑sizing. This step gives you a practical tool to continuously monitor and reduce your ML infrastructure spending.",
              "whatToSearch": "kubecost cost optimization kubernetes",
              "resources": [
                {
                  "title": "Kubecost",
                  "url": "https://www.kubecost.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Use spot instances and right‑size your resources",
              "description": "If you are on a cloud provider, configure a node pool with spot/preemptible instances for interruptible workloads (e.g., training jobs, batch inference). Label the nodes as `spot: true` and add tolerations to your pod specs. Implement checkpointing in your application to handle sudden termination. For right‑sizing, use tools like `VerticalPodAutoscaler` (VPA) or Kubecost’s recommendations to adjust CPU and memory requests. Test by running a batch inference job on spot nodes and verifying that it can recover from preemption. This step shows how to significantly reduce costs for workloads that can tolerate interruptions.",
              "whatToSearch": "kubernetes spot instances ml right sizing",
              "resources": [
                {
                  "title": "AWS Spot",
                  "url": "https://aws.amazon.com/ec2/spot/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "kubernetes hpa keda ml autoscaling",
          "resources": [
            {
              "title": "HPA",
              "url": "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Horizontal Pod Autoscaling",
              "description": "The Horizontal Pod Autoscaler (HPA) automatically adjusts the number of replicas of a deployment based on observed metrics. The most common metrics are CPU and memory utilization, but you can also use custom metrics (e.g., requests per second, queue length) exposed via Prometheus. HPA periodically checks the metrics and calculates the desired replica count using a formula. It respects `minReplicas` and `maxReplicas` limits and applies a scale‑down delay to avoid thrashing. For inference services, HPA ensures you have enough capacity during traffic spikes and saves resources during quiet periods. It works seamlessly with KServe and Seldon Core. Properly tuned HPA is a cornerstone of cost‑efficient, resilient ML serving.",
              "whatToSearch": "horizontal pod autoscaler ml",
              "resources": [
                {
                  "title": "HPA",
                  "url": "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "KEDA (Event-driven scaling)",
              "description": "KEDA (Kubernetes Event‑driven Autoscaling) extends HPA to scale based on external event sources such as Kafka, RabbitMQ, Redis, Prometheus, or cloud storage. It is ideal for batch inference or asynchronous workloads where demand is driven by messages in a queue. KEDA can scale pods from zero (idle) up to many replicas as the queue fills, and back down to zero when the queue empties. You define a `ScaledObject` that specifies the trigger (e.g., Kafka topic and consumer group) and the target metric (e.g., number of messages per pod). KEDA integrates with HPA and supports both push‑based and pull‑based scalers. Using KEDA, you can dramatically reduce costs for event‑driven ML pipelines.",
              "whatToSearch": "keda event driven scaling ml",
              "resources": [
                {
                  "title": "KEDA",
                  "url": "https://keda.sh/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Kubecost",
              "description": "Kubecost provides real‑time cost visibility for Kubernetes clusters, breaking down spending by namespace, deployment, service, and even custom labels. It integrates with cloud provider billing (AWS, GCP, Azure) and Prometheus metrics. You can see the cost of running your ML inference services and training jobs, identify wasteful resources (e.g., over‑provisioned pods, idle nodes), and get recommendations for right‑sizing. Kubecost also supports cost‑alerting and budget tracking. For ML teams, Kubecost is invaluable for understanding where money goes and for optimizing resource allocation. By regularly reviewing Kubecost dashboards, you can reduce cloud spending without sacrificing performance.",
              "whatToSearch": "kubecost ml cost optimization",
              "resources": [
                {
                  "title": "Kubecost",
                  "url": "https://www.kubecost.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Spot Instances & Right-Sizing",
              "description": "Spot instances (or preemptible VMs) offer large discounts (60‑90%) on cloud compute, but they can be terminated at any time. Use them for interruptible ML workloads: training jobs (with checkpointing), batch inference, hyperparameter tuning, and data preprocessing. Right‑sizing means adjusting CPU and memory requests to match actual usage. Over‑provisioning wastes money; under‑provisioning causes performance issues. Use tools like Vertical Pod Autoscaler (VPA) or Kubecost’s recommendations to find the optimal request values. Combining spot instances with right‑sizing can cut infrastructure costs dramatically. For production inference, run only stateless, fault‑tolerant workloads on spot, and always have fallback mechanisms (e.g., fallback to on‑demand).",
              "whatToSearch": "spot instances ml right sizing",
              "resources": [
                {
                  "title": "AWS Spot",
                  "url": "https://aws.amazon.com/ec2/spot/",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 12,
      "title": "Governance & Ethics",
      "description": "Responsible AI Ops ensures that machine learning systems are transparent, secure, and fair. This section covers model cards for standardised documentation, ML security to protect against adversarial attacks and model stealing, and bias mitigation using tools like Fairlearn. You will learn to document ethical considerations, comply with regulations, and build systems that are safe and equitable. By the end, you will be able to deploy ML models responsibly, with proper governance and risk management.",
      "topics": [
        {
          "title": "Model Cards",
          "description": "Model cards are standardised documents that describe the purpose, performance, limitations, and ethical considerations of a machine learning model. They improve transparency for stakeholders, auditors, and end‑users. This topic covers the content of a model card (intended use, training data, metrics, fairness evaluation), versioning of model cards, and using them to support compliance with regulations like the EU AI Act. By the end, you will be able to write comprehensive model cards for your own models.",
          "preparationIntro": {
            "intro": "Model cards document model purpose, limitations, and intended use. They improve transparency and help stakeholders understand trade-offs.",
            "points": [
              "Document: intended use, limitations, performance, and data.",
              "Share via model registry or standalone docs.",
              "Include ethical considerations and versioning."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read the Model Cards paper and summarise the framework",
              "description": "Download and read the original Model Cards paper by Mitchell et al. (2019). Focus on the sections describing the required elements: model details, intended use, factors (demographic, environmental), metrics, evaluation data, training data, and ethical considerations. Write a one‑page summary that explains what each section should contain and why it matters. After reading, you should be able to list the core components of a model card and explain how they improve transparency. This step gives you the theoretical foundation for creating your own model cards.",
              "whatToSearch": "model cards paper mitchell 2019",
              "resources": [
                {
                  "title": "Model Cards",
                  "url": "https://modelcards.withgoogle.com/about",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Create a model card for a trained model using a template",
              "description": "Take a model you have trained (e.g., a classifier from a previous project). Use the Hugging Face model card template or Google’s template. Fill in the following sections: model description, intended uses and limitations, training data, evaluation data, performance metrics (accuracy, precision, recall by subgroup), ethical considerations (bias, privacy, potential harms), and caveats. Save the model card as a `README.md` in the model’s repository. Push it to the Hugging Face Hub or your model registry. This step gives you practical experience in documenting a model thoroughly.",
              "whatToSearch": "huggingface model card template",
              "resources": [
                {
                  "title": "Model Cards",
                  "url": "https://modelcards.withgoogle.com/about",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Update a model card for a new model version and track changes",
              "description": "Create a second version of your model (e.g., retrained with additional data). Update the model card accordingly: increment the version number, add a changelog entry describing what changed (e.g., new training data, improved accuracy). Add a section on compliance with the EU AI Act (e.g., risk classification). Store the model card alongside the new model version in your registry, and keep the old version’s card for reference. Write a script that automatically extracts metrics from your training pipeline and inserts them into the model card. This step teaches you how to version documentation and maintain an audit trail.",
              "whatToSearch": "model card versioning compliance",
              "resources": []
            }
          ],
          "whatToSearch": "model cards ml documentation transparency",
          "resources": [
            {
              "title": "Model Cards",
              "url": "https://modelcards.withgoogle.com/about",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Documentation",
              "description": "Model cards standardise the documentation of ML models. They include sections such as model description (architecture, training algorithm), intended use (primary users, use cases), out‑of‑scope uses, training data (source, preprocessing), evaluation data (metrics, methodology), performance metrics (overall and by subgroup), and ethical considerations. Tools like Hugging Face model cards provide templates. Store model cards in the model registry alongside the model artifacts. Good documentation helps stakeholders understand trade‑offs, supports reproducibility, and builds trust. Without a model card, it is nearly impossible to evaluate whether a model is suitable for a given application or to audit it for fairness.",
              "whatToSearch": "model card documentation template",
              "resources": [
                {
                  "title": "Papers with Code",
                  "url": "https://paperswithcode.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Ethical Considerations & Versioning",
              "description": "Ethical considerations in a model card include known biases, privacy risks, safety concerns, and potential societal impact. Document any fairness evaluations (e.g., disparate impact across demographic groups) and mitigation strategies (e.g., re‑weighting, post‑processing). Version the model card whenever the model changes, using a changelog to record updates (e.g., added new training data, improved fairness metric). Store the model card in the registry with the model version. Versioning ensures traceability for audits and compliance. Ethical documentation builds trust and supports responsible AI governance.",
              "whatToSearch": "model card ethical considerations versioning",
              "resources": [
                {
                  "title": "Model Cards",
                  "url": "https://modelcards.withgoogle.com/about",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Compliance & Regulations",
              "description": "Model cards help demonstrate compliance with regulations such as the EU AI Act, GDPR, and sector‑specific rules (e.g., finance, healthcare). Document the model’s risk classification (e.g., high‑risk AI system under the EU AI Act), intended use, and mitigation measures (e.g., human oversight, transparency obligations). Keep track of regulatory updates and update model cards accordingly. For high‑risk systems, include an audit trail and evidence of testing. Model cards are a key tool for responsible AI deployment and can reduce legal liability. By using them, you show due diligence and commitment to ethical practices.",
              "whatToSearch": "eu ai act model cards compliance",
              "resources": [
                {
                  "title": "EU AI Act",
                  "url": "https://artificialintelligenceact.eu/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "ML Security",
          "description": "ML security protects models and inference APIs from attacks such as adversarial examples, model stealing, and input injection. This topic covers adversarial robustness (defending against crafted perturbations), model stealing (preventing extraction of model parameters via API queries), and input validation (sanitising and rate‑limiting inference requests). By the end, you will be able to identify common security threats and implement defences to make your ML systems more resilient.",
          "preparationIntro": {
            "intro": "ML security addresses adversarial robustness, model stealing, and input validation. Defend against attacks that exploit model behavior.",
            "points": [
              "Adversarial robustness: input perturbations that fool models.",
              "Model stealing: extracting models via API queries.",
              "Input validation: sanitize and validate inference inputs."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read the OWASP ML Top 10 and identify relevant risks for your system",
              "description": "Review the OWASP Top 10 for Machine Learning (ML) applications. Focus on risks such as model injection, data poisoning, adversarial examples, and model stealing. For each risk, write a short note on how it might affect your model (e.g., an attacker could poison your training data, or steal your model by querying the API). Then, prioritise the top three risks for your system. This step ensures you are aware of the threat landscape and can plan appropriate defences.",
              "whatToSearch": "owasp ml top 10 security risks",
              "resources": [
                {
                  "title": "OWASP ML",
                  "url": "https://owasp.org/www-project-machine-learning-security-top-10/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Implement input validation and rate limiting for an inference endpoint",
              "description": "Take a model serving endpoint (e.g., using KServe or a simple Flask app). Add input validation: define a JSON schema for the input, check that all required fields are present and of the correct type, and reject requests that violate the schema. Also add a rate limiter (e.g., using `flask‑limiter` or a middleware) to allow at most 100 requests per minute per IP. Test by sending malformed requests (wrong data type) and high‑frequency requests, verifying that the endpoint returns `400` and `429` respectively. This step protects your model from injection attacks and brute‑force model stealing.",
              "whatToSearch": "ml inference input validation rate limiting",
              "resources": [
                {
                  "title": "OWASP ML",
                  "url": "https://owasp.org/www-project-machine-learning-security-top-10/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Simulate an adversarial attack and apply a defence",
              "description": "Train a simple image classifier (e.g., on MNIST). Use a library like `Adversarial Robustness Toolbox` or `Foolbox` to generate adversarial examples (e.g., Fast Gradient Sign Method). Verify that the original model misclassifies the perturbed images. Then, apply a defence: adversarial training (augment the training set with adversarial examples) or input transformation (e.g., feature squeezing, JPEG compression). Retrain and test the robustness again. Measure the trade‑off between clean accuracy and robustness. This step gives you hands‑on experience with adversarial attacks and basic defences, which is essential for high‑security applications.",
              "whatToSearch": "adversarial robustness toolbox python",
              "resources": []
            }
          ],
          "whatToSearch": "ml security adversarial model stealing",
          "resources": [
            {
              "title": "OWASP ML",
              "url": "https://owasp.org/www-project-machine-learning-security-top-10/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Adversarial Robustness",
              "description": "Adversarial examples are inputs crafted by adding small, often imperceptible perturbations that cause a model to misclassify. For example, adding noise to a stop‑sign image can make a self‑driving car model see it as a speed‑limit sign. Defences include adversarial training (training on adversarial examples), input transformation (e.g., denoising, JPEG compression), and certified defences (provable robustness). For high‑stakes models, test robustness against known attacks using libraries like ART or Foolbox. Adversarial robustness is a key requirement for deploying ML in security‑critical domains such as finance, healthcare, and autonomous systems.",
              "whatToSearch": "adversarial robustness ml defense",
              "resources": [
                {
                  "title": "OWASP ML",
                  "url": "https://owasp.org/www-project-machine-learning-security-top-10/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Model Stealing & Extraction",
              "description": "Model stealing occurs when an attacker queries your model API many times and uses the input‑output pairs to train a surrogate model that mimics your model. This is a concern for proprietary models. Defences include rate limiting (restrict the number of queries per user), input filtering (detect suspicious patterns), adding noise to outputs (differential privacy), and limiting the detail of error messages. For high‑value models, also monitor query patterns for anomalies. Model stealing can lead to intellectual property theft and competitive advantage loss. Implementing rate limiting and query monitoring is a practical first step to mitigate this risk.",
              "whatToSearch": "model stealing extraction prevention",
              "resources": [
                {
                  "title": "OWASP ML",
                  "url": "https://owasp.org/www-project-machine-learning-security-top-10/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Input Validation & Sanitization",
              "description": "Input validation and sanitisation are the first line of defence against injection attacks. For inference APIs, validate that the input conforms to the expected schema (data types, ranges, required fields). Sanitise string inputs to remove or escape special characters that could be used for prompt injection (for LLMs) or SQL injection (if the input is later used in a database query). Also implement rate limiting to prevent brute‑force attacks. Fail fast on invalid inputs, returning a clear error message (but avoid revealing internal details). Input validation is foundational for ML security – never trust user input, even if it comes from an authenticated source.",
              "whatToSearch": "ml inference input validation sanitization",
              "resources": [
                {
                  "title": "OWASP ML",
                  "url": "https://owasp.org/www-project-machine-learning-security-top-10/",
                  "type": "documentation"
                }
              ]
            }
          ]
        },
        {
          "title": "Bias Mitigation",
          "description": "Bias mitigation ensures that ML models do not produce unfair outcomes across different demographic groups. This topic covers Fairlearn, a Python library for assessing and mitigating unfairness. You will learn to compute fairness metrics (demographic parity, equalised odds), use mitigation algorithms (reduction, post‑processing), and document fairness evaluations. You will also learn explainability techniques (SHAP, LIME) to understand model decisions and support audits. By the end, you will be able to identify and reduce bias in your models.",
          "preparationIntro": {
            "intro": "Bias mitigation identifies and reduces unfairness across groups. Fairlearn and similar tools help assess and mitigate disparate impact.",
            "points": [
              "Assess: measure fairness metrics across demographic groups.",
              "Mitigate: use constraints, post-processing, or data augmentation.",
              "Explain: use SHAP or LIME to understand decisions."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read Fairlearn documentation and compute fairness metrics on a dataset",
              "description": "Install Fairlearn (`pip install fairlearn`). Load a dataset with a sensitive attribute (e.g., the `adult` income dataset with `sex` or `race`). Train a simple classifier (e.g., logistic regression). Use Fairlearn to compute demographic parity (difference in positive prediction rates) and equalised odds (difference in true positive rates) across the sensitive groups. Visualise the metrics using the Fairlearn dashboard. Interpret the results: if the metrics differ significantly, the model may be biased. This step gives you a practical method to detect unfairness.",
              "whatToSearch": "fairlearn fairness metrics example",
              "resources": [
                {
                  "title": "Fairlearn",
                  "url": "https://fairlearn.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Apply a mitigation technique using Fairlearn and compare results",
              "description": "Using the same dataset and model, apply a mitigation algorithm. For example, use the `Reduction` algorithm with a demographic parity constraint. Train a new model. Compute the fairness metrics again. Compare the mitigated model’s metrics with the original. Also compare accuracy to understand the trade‑off. Try post‑processing (e.g., `ThresholdOptimizer`) to adjust predictions. Document the results in a model card. This step teaches you how to reduce bias while balancing performance, a key skill for responsible AI.",
              "whatToSearch": "fairlearn mitigation reduction postprocessing",
              "resources": [
                {
                  "title": "Fairlearn",
                  "url": "https://fairlearn.org/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "whatToSearch": "fairlearn ml bias fairness mitigation",
          "resources": [
            {
              "title": "Fairlearn",
              "url": "https://fairlearn.org/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Fairlearn",
              "description": "Fairlearn is a Python library for assessing and mitigating unfairness in ML. You define sensitive attributes (e.g., gender, race) and compute fairness metrics: demographic parity (equal positive rates), equalised odds (equal true positive and false positive rates), and equal opportunity (equal true positive rates). Fairlearn provides mitigation algorithms: reduction (train with fairness constraints), post‑processing (adjust predictions), and data‑preprocessing (re‑weight). It integrates with scikit‑learn. Assess fairness during development and in production; document findings in model cards. Fairness is essential for responsible ML—unfair models can harm underrepresented groups. After using Fairlearn, you will be able to quantify and reduce bias systematically.",
              "whatToSearch": "fairlearn fairness metrics mitigation",
              "resources": [
                {
                  "title": "Fairlearn",
                  "url": "https://fairlearn.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Explainability & Audit",
              "description": "Explainability helps you understand why a model made a particular prediction. Use SHAP (SHapley Additive exPlanations) or LIME (Local Interpretable Model‑agnostic Explanations) to generate feature importance plots for individual predictions. For example, explain why a loan application was denied. Explainability supports debugging, stakeholder trust, and regulatory compliance. For audits, combine explainability with fairness metrics to create an audit trail. Document the explanations and fairness evaluations in model cards. For regulated domains (finance, healthcare), explainability may be legally required. Using SHAP and Fairlearn together gives you a powerful toolkit for responsible AI.",
              "whatToSearch": "shap lime explainability ml audit",
              "resources": [
                {
                  "title": "Fairlearn",
                  "url": "https://fairlearn.org/",
                  "type": "documentation"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
