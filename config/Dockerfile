FROM python:3.9-slim
WORKDIR /app
COPY python/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY python/ .
# Intentionally no non-root USER directive.
EXPOSE 5000
CMD ["python", "app.py"]
