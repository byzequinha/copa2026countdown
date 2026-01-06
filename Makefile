.PHONY: help build run stop logs clean restart dev prod shell health

# Variáveis
IMAGE_NAME = copa2026-countdown
CONTAINER_NAME = copa2026-app
PORT = 8026

# Help
help: ## Mostra esta mensagem de ajuda
	@echo "Copa 2026 Countdown - Comandos Docker"
	@echo ""
	@echo "Uso: make [comando]"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

# Desenvolvimento
dev: ## Inicia o servidor de desenvolvimento (sem Docker)
	npm run dev

# Docker Compose
up: ## Inicia os containers com docker-compose
	docker-compose up -d

down: ## Para e remove os containers
	docker-compose down

logs: ## Mostra os logs do container em tempo real
	docker-compose logs -f

restart: ## Reinicia os containers
	docker-compose restart

rebuild: ## Reconstrói e reinicia os containers
	docker-compose up -d --build

# Docker direto
build: ## Constrói a imagem Docker
	docker build -t $(IMAGE_NAME) .

run: ## Executa o container
	docker run -d -p $(PORT):80 --name $(CONTAINER_NAME) $(IMAGE_NAME)

stop: ## Para e remove o container
	docker stop $(CONTAINER_NAME) || true
	docker rm $(CONTAINER_NAME) || true

# Utilidades
shell: ## Abre um shell dentro do container
	docker exec -it $(CONTAINER_NAME) sh

health: ## Verifica o status de saúde do container
	@docker inspect $(CONTAINER_NAME) --format='{{json .State.Health}}' | jq

ps: ## Lista containers rodando
	docker ps -a | grep $(IMAGE_NAME) || echo "Nenhum container encontrado"

stats: ## Mostra estatísticas de uso de recursos
	docker stats $(CONTAINER_NAME) --no-stream

# Limpeza
clean: ## Remove containers, imagens e volumes não utilizados
	docker-compose down -v
	docker rmi $(IMAGE_NAME) || true
	docker system prune -f

clean-all: ## Limpeza completa (cuidado!)
	docker-compose down -v
	docker rmi $(IMAGE_NAME) || true
	docker system prune -af

# Produção
prod-build: ## Build otimizado para produção
	docker build --no-cache -t $(IMAGE_NAME):latest .

prod-run: ## Executa em modo produção na porta 80
	docker run -d -p 80:80 --name $(CONTAINER_NAME) --restart unless-stopped $(IMAGE_NAME):latest

# Docker Hub
push: ## Envia a imagem para o Docker Hub (configure DOCKER_USER)
	@if [ -z "$(DOCKER_USER)" ]; then \
		echo "Erro: Defina DOCKER_USER. Exemplo: make push DOCKER_USER=seu-usuario"; \
		exit 1; \
	fi
	docker tag $(IMAGE_NAME) $(DOCKER_USER)/$(IMAGE_NAME):latest
	docker push $(DOCKER_USER)/$(IMAGE_NAME):latest

pull: ## Baixa a imagem do Docker Hub (configure DOCKER_USER)
	@if [ -z "$(DOCKER_USER)" ]; then \
		echo "Erro: Defina DOCKER_USER. Exemplo: make pull DOCKER_USER=seu-usuario"; \
		exit 1; \
	fi
	docker pull $(DOCKER_USER)/$(IMAGE_NAME):latest

# Teste
test-build: ## Testa o build localmente
	docker build -t $(IMAGE_NAME):test .
	@echo "Build completado com sucesso!"

test-run: ## Testa a execução do container
	@echo "Iniciando container de teste..."
	docker run -d -p $(PORT):80 --name $(CONTAINER_NAME)-test $(IMAGE_NAME)
	@echo "Aguardando container inicializar..."
	sleep 5
	@echo "Testando endpoint..."
	curl -f http://localhost:$(PORT) > /dev/null 2>&1 && echo "✓ Container funcionando!" || echo "✗ Erro ao acessar container"
	@echo "Parando container de teste..."
	docker stop $(CONTAINER_NAME)-test
	docker rm $(CONTAINER_NAME)-test

# Configuração
install: ## Instala dependências do projeto
	npm install

typecheck: ## Verifica tipos TypeScript
	npm run typecheck

lint: ## Executa o linter
	npm run lint

# Informações
info: ## Mostra informações sobre a imagem e container
	@echo "=== Imagem ==="
	docker images | grep $(IMAGE_NAME) || echo "Imagem não encontrada"
	@echo ""
	@echo "=== Container ==="
	docker ps -a | grep $(IMAGE_NAME) || echo "Container não encontrado"
	@echo ""
	@echo "=== Rede ==="
	docker network ls | grep copa2026 || echo "Rede não encontrada"
