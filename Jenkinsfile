pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                // Récupère le code depuis Git
                git branch: 'main', url: 'https://github.com/stevans7/cypress.git'
            }
        }

        stage('Install dependencies') {
            steps {
                // Installe les modules Node
                bat 'npm install'
            }
        }

        stage('Run Cypress Tests') {
            steps {
                // Lance le test sans interface
                bat 'npx cypress run '
            }
        }

        stage('Archive Results') {
            steps {
                // Archive les résultats 
                junit 'results/*.xml'
                archiveArtifacts artifacts: 'cypress/screenshots/**/*.*', allowEmptyArchive: true
                archiveArtifacts artifacts: 'cypress/videos/**/*.*', allowEmptyArchive: true
            }
        }
    }

    post {
        always {
            echo("Pipeline terminé.")
        }
        failure {
            echo("Les tests ont échoué.") 
        }
    }
}