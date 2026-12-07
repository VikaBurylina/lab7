# Каталог студентських проєктів (ЛР №7, варіант 3)

Статичний вебзастосунок із пошуком за назвою та фільтром за статусом
(planned / in_progress / done). Автоматично тестується, збирається і
публікується на GitHub Pages через GitHub Actions; також запускається в Docker.

## Команди

```bash
npm ci            # встановлення за lock-файлом
npm test          # 6 автоматизованих тестів (node:test)
npm run build     # збірка артефакту dist/
npx --yes serve dist   # локальний перегляд
```

## Docker

```bash
docker build -t devops-catalog:1.0 .
docker run --rm -d --name catalog -p 127.0.0.1:8080:80 devops-catalog:1.0
curl http://localhost:8080
docker stop catalog
```

## CI/CD

Файл `.github/workflows/ci-cd.yml`: job `build` (npm ci → npm test → npm run build →
артефакт dist) виконується для push і pull request; job `deploy` — лише для push у `main`
після успішного `build`.
Репозиторій: https://github.com/VikaBurylina/lab7