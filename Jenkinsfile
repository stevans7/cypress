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
                // Installe les modules Node.js nécessaires
                bat 'npm install'
            }
        }

        stage('Run Cypress Tests') {
            steps {
                // Lance les tests Cypress en headless et génère un rapport JUnit
                bat 'npx cypress run --reporter junit --reporter-options "mochaFile=results/test-[hash].xml,toConsole=true"'
            }
        }

        stage('Archive Results') {
            steps {
                // Archive les résultats pour pouvoir les consulter dans Jenkins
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