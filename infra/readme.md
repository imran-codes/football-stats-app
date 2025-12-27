This was my command to create the main.tf file with copilot:

I have google cloud project and I want have the ability to make update to my backend node js api which hooks and updates to firestore database in my google cloud project. Create the main tf to reflect this. Also on the other hand I want make sure that my frontend which a react and typescript app is making the relevant changes and updatin the backend accordingly. What my backend does is builds a container with cloud build, then it pushes it to artifact registry and finally deploys it to cloud run. The frontend is deploy with firebase hosting

terraform {
required_version = ">= 1.0"

    required_providers {
        google = {
            source  = "hashicorp/google"
            version = "~> 5.0"
        }
    }

}

provider "google" {
project = var.project_id
region = var.region
}

# Variables

variable "project_id" {
description = "GCP Project ID"
type = string
}

variable "region" {
description = "GCP region"
type = string
default = "europe-west1"
}

variable "backend_service_name" {
description = "Cloud Run service name"
type = string
default = "football-cloud-backend"
}

variable "frontend_site_id" {
description = "Firebase hosting site ID"
type = string
default = "football-cloud-project"
}

# Enable required APIs

resource "google_project_service" "required_apis" {
for_each = toset([
"cloudbuild.googleapis.com",
"run.googleapis.com",
"artifactregistry.googleapis.com",
"firestore.googleapis.com",
"firebase.googleapis.com",
"firebasehosting.googleapis.com",
])

    service            = each.value
    disable_on_destroy = false

}

# Artifact Registry Repository

resource "google_artifact_registry_repository" "backend_repo" {
location = var.region
repository_id = "football-cloud-backend"
description = "Docker repository for backend API"
format = "DOCKER"

    depends_on = [google_project_service.required_apis]

}

# Firestore Database

resource "google_firestore_database" "database" {
name = "(default)"
location_id = var.region
type = "FIRESTORE_NATIVE"

    depends_on = [google_project_service.required_apis]

}

# Cloud Run Service

resource "google_cloud_run_service" "backend_api" {
name = var.backend_service_name
location = var.region

    template {
        spec {
            containers {
                image = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.backend_repo.repository_id}/backend:latest"

                env {
                    name  = "football-cloud-project"
                    value = var.project_id
                }

                resources {
                    limits = {
                        cpu    = "1000m"
                        memory = "512Mi"
                    }
                }
            }

            service_account_name = google_service_account.backend_sa.email
        }

        metadata {
            annotations = {
                "autoscaling.knative.dev/maxScale" = "10"
                "autoscaling.knative.dev/minScale" = "0"
            }
        }
    }

    traffic {
        percent         = 100
        latest_revision = true
    }

    depends_on = [google_project_service.required_apis]

}

# Cloud Run IAM - Allow public access

resource "google_cloud_run_service_iam_member" "public_access" {
service = google_cloud_run_service.backend_api.name
location = google_cloud_run_service.backend_api.location
role = "roles/run.invoker"
member = "allUsers"
}

# Service Account for Backend

resource "google_service_account" "backend_sa" {
account_id = "backend-api-sa"
display_name = "Backend API Service Account"
}

# Grant Firestore access to backend service account

resource "google_project_iam_member" "backend_firestore_user" {
project = var.project_id
role = "roles/datastore.user"
member = "serviceAccount:${google_service_account.backend_sa.email}"
}

# Cloud Build Trigger for Backend

resource "google_cloudbuild_trigger" "backend_trigger" {
name = "backend-deploy-trigger"
location = var.region

    github {
        owner = "YOUR_GITHUB_USERNAME"
        name  = "YOUR_BACKEND_REPO"
        push {
            branch = "^main$"
        }
    }

    filename = "cloudbuild.yaml"

    depends_on = [google_project_service.required_apis]

}

# Service Account for Cloud Build

resource "google_service_account" "cloudbuild_sa" {
account_id = "cloudbuild-sa"
display_name = "Cloud Build Service Account"
}

# Grant Cloud Build permissions

resource "google_project_iam_member" "cloudbuild_roles" {
for_each = toset([
"roles/run.admin",
"roles/artifactregistry.writer",
"roles/iam.serviceAccountUser",
])

    project = var.project_id
    role    = each.value
    member  = "serviceAccount:${google_service_account.cloudbuild_sa.email}"

}

# Firebase Hosting Site

resource "google_firebase_hosting_site" "frontend" {
site_id = var.frontend_site_id

    depends_on = [google_project_service.required_apis]

}

# Outputs

output "backend_url" {
description = "Cloud Run service URL"
value = google_cloud_run_service.backend_api.status[0].url
}

output "artifact_registry_repository" {
description = "Artifact Registry repository URL"
value = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.backend_repo.repository_id}"
}

output "firebase_hosting_site" {
description = "Firebase Hosting site ID"
value = google_firebase_hosting_site.frontend.site_id
}
