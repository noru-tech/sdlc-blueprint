terraform {
  required_version = ">= 1.8.0"

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 8.12"
    }
  }
}

variable "project_id" {
  type        = string
  description = "Target cloud project identifier."
}

variable "region" {
  type        = string
  default     = "europe-west1"
  description = "Deployment region."
}

variable "environment" {
  type        = string
  description = "Logical environment name (staging or production)."

  validation {
    condition     = contains(["staging", "production"], var.environment)
    error_message = "environment must be either staging or production."
  }
}

resource "google_storage_bucket" "audit_artifacts" {
  name                        = "${var.project_id}-sdlc-${var.environment}-artifacts"
  project                     = var.project_id
  location                    = var.region
  uniform_bucket_level_access = true
  public_access_prevention    = "enforced"
  force_destroy               = false

  versioning {
    enabled = true
  }

  lifecycle_rule {
    condition {
      age = 400
    }
    action {
      type = "Delete"
    }
  }
}
