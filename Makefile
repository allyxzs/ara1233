.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1233 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1233 demo
grafico:
	./bin/ara1233 grafico > assets/grafico.svg
serve:
	./bin/ara1233 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1233 grafico > /tmp/ara1233-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1233-grafico-check.svg
	./bin/ara1233 demo > /dev/null
	./bin/ara1233 plan exemplo/inspecoes.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
