# Docker Microservices Demo

A simple demo project showing how multiple services can communicate using Docker custom networks.

This project was created for learning and experimentation.

## Services Included

- C# ASP.NET Core service
- Python Flask service
- Node.js frontend

## Goal

Demonstrate:

- Running multiple containers
- Docker custom networking
- Container-to-container communication
- Using service names instead of IP addresses

## Architecture

Frontend (Node.js)
↓
C# API Service
↓
Python Notification Service

## What I Learned

- localhost inside containers points to itself
- use container names on shared networks
- bind services to 0.0.0.0
- host ports and container ports are different

## Run Example

```bash
docker network create network-microservice