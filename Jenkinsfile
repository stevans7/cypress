pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                // Récupère le code depuis Git
                git branch: 'main', url: 'https://gitlab.com/ton-compte/ton-projet.git'
            }
        }

        stage('Install dependencies') {
            steps {
                // Installe les modules Node.js nécessaires
                sh 'npm install'
            }
        }

        stage('Run Cypress Tests') {
            steps {
                // Lance les tests Cypress en headless et génère un rapport JUnit
                sh 'npx cypress run --reporter junit --reporter-options "mochaFile=results/test-[hash].xml,toConsole=true"'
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
            echo "Pipeline terminé."
        }
        failure {
            echo "⚠️ Les tests ont échoué."
        }
    }
}
