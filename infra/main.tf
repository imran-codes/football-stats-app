terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 5.0"
    }
  }
}

provider "google" {
  project = var.project_id
  region  = var.region
}

variable "project_id" {
  type = string
  default = "football-cloud-backend"
}

variable "region" {
  type    = string
  default = "europe-west1"
}

# We'll add advanced resources in Phase 2:
# - Pub/Sub topic
# - BigQuery dataset/table
