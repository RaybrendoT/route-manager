up:
	docker compose -f backend/docker-compose.yml up -d

down:
	docker compose -f backend/docker-compose.yml down

dev:
	cd backend && npm run dev

front:
	cd route-manager-starter && npm start
