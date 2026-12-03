#!/bin/bash

# Script to activate next session automatically
# Usage: ./scripts/activate-next-session.sh [version]

VERSION="${1:-5}"

echo "🔄 Activating Session ${VERSION}..."

# Check if Session 4 is at least 80% complete
SESSION4_FILE="Session_4_Testing_Polish.md"
if [ ! -f "$SESSION4_FILE" ]; then
    echo "❌ $SESSION4_FILE not found. Is Session 4 started?"
    exit 1
fi

# Count completed tasks (items with [x])
TOTAL_TASKS=$(grep -o "\[ \]" "$SESSION4_FILE" | wc -l)
COMPLETED_TASKS=$(grep -o "\[x\]" "$SESSION4_FILE" | wc -l)

if [ $TOTAL_TASKS -eq 0 ]; then
    echo "⚠️ No tasks found in session file. Using threshold-based activation."
else
    PERCENTAGE=$((COMPLETED_TASKS * 100 / TOTAL_TASKS))
    if [ $PERCENTAGE -lt 80 ]; then
        echo "❌ Session 4 is only ${PERCENTAGE}% complete. Needs at least 80% before handover!"
        exit 1
    fi
    echo "✅ Session 4 is ${PERCENTAGE}% complete. Ready for handover!"
fi

# Generate Session 5 checklist
echo ""
echo "📝 Generating Session 5 checklist..."

cat > Session_5_Deployment_Prep.md << 'EOF'
# Session 5: Deployment Prep

## Goals
- Prepare app for production deployment
- Set up environment variables for prod/staging/development
- Configure CI/CD pipeline basics
- Add health check endpoints
- Implement logging and monitoring
- Test in staging environment

## Tasks Checklist
EOF

# Generate subtasks
cat >> Session_5_Deployment_Prep.md << 'EOF'
### 🚀 Deployment Configuration
- [ ] Create .env.production.example file
- [ ] Document production environment variables required
- [ ] Configure database connection strings for prod
- [ ] Set up SSL certificate handling (optional)
- [ ] Add deployment config (e.g., PM2, systemd, or container orchestration)

### 📊 Monitoring & Logging
- [ ] Integrate logging library (e.g., Winston, Pino, Morgan)
- [ ] Add request logging middleware
- [ ] Configure log levels per environment (dev vs prod)
- [ ] Set up health check endpoint (`GET /health`)
- [ ] Add uptime/metrics endpoint (`GET /metrics`)

### ⚙️ CI/CD Pipeline
- [ ] Create GitHub Actions workflow for build/test
- [ ] Setup deployment workflow (optional: to Heroku/AWS/Docker Hub)
- [ ] Configure automated testing in CI
- [ ] Add linting/formatting checks in pipeline

### 🧪 Staging Environment
- [ ] Configure staging database/connection
- [ ] Create staging deployment config
- [ ] Test app in staging before prod push
- [ ] Document staging vs production differences

### 🔒 Security Hardening (Production)
- [ ] Implement CORS policies for production
- [ ] Add rate limiting to API endpoints
- [ ] Configure secure headers (Helmet, etc.)
- [ ] Review and remove debug console.log in prod builds

---

## Deliverables
- Production-ready configuration files
- CI/CD pipeline working
- Health check and monitoring endpoints
- Security hardening applied
- Documentation for deployment

---

## Workflow Notes
- Create a new branch at the start of each session (e.g., `session-5-deployment-prep`)
- Pull request when completed to merge changes back to main

---

## Next Session: Session 6 (Production Launch)
EOF

# Update README with handover note
echo "" >> README.md
echo "---" >> README.md
echo "## 🔄 Handover Status" >> README.md
echo "✅ Session 4 Complete - Session 5 Activated!" >> README.md
echo "📄 See `Session_5_Deployment_Prep.md` for next tasks" >> README.md

# Create session complete trigger file
DATE=$(date "+%Y-%m-%d")
cat > .session-complete-v4.txt << EOF
# ✅ Session 4 Complete - Ready for Session 5 activation
# Created: ${DATE}
# Status: Auto-handover triggered
EOF

echo ""
echo "✅ Handover complete!"
echo "📄 Created: Session_5_Deployment_Prep.md"
echo "📄 Updated: README.md"
echo "📄 Created trigger: .session-complete-v4.txt"
echo ""
echo "🎯 Next steps:"
echo "1. Review Session 5 checklist"
echo "2. Create new branch: session-5-deployment-prep"
echo "3. Start tackling Session 5 tasks"
