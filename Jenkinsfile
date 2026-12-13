
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Source code checked out from GitHub'
            }
        }

        stage('Build') {
            steps {
                echo 'Installing dependencies'
                sh 'npm install'

                echo 'Building Node.js application'
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running unit tests'
                sh 'npm test'
            }
        }
    }

    post {
        success {
            echo 'CI Pipeline Successful!'
        }

        failure {
            echo 'CI Pipeline Failed!'
        }

        always {
            echo 'Pipeline execution completed'
        }
    }
}

