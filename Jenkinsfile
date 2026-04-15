pipeline {
    agent any

    environment {
        NODE_ENV = 'development'
    }

    tools {
        nodejs 'NodeJS' // Make sure NodeJS tool is configured in Jenkins with this name
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm run test:ci'
            }
            post {
                always {
                    junit 'junit.xml' // if jest-junit is configured to output here
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                // Assuming Docker is available on the Jenkins agent
                sh 'docker build -t task-manager-app:latest .'
            }
        }

        stage('Deploy') {
            steps {
                // Example of starting the app locally using Docker Compose in Jenkins
                sh 'docker compose up -d --build'
            }
        }
    }

    post {
        success {
            echo 'Pipeline executed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the logs.'
        }
    }
}
