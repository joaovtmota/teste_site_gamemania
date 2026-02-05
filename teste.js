const {Builder, By, Key, until} = require('selenium-webdriver');

async function IniciarTestes() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        console.log("Iniciando testes automatizados...");
        await driver.get('file:///C:/Users/ead_dev/Downloads/site-GameMania-main/site-GameMania-main/index.html');
        await driver.manage().window().maximize();

        console.log("\\n=== Iniciando Teste 01: Botão anterior do banner ===");
        let BannerBotaoAnt = await driver.wait(until.elementLocated(By.className('carousel-control-prev')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", BannerBotaoAnt);
        BannerBotaoAnt.click();
        await driver.sleep(1000);
        console.log("--> Sucesso: Botão de navegação anterior do banner clicado.");

        console.log("\\n=== Iniciando Teste 02: Botão próximo do banner ===");
        let BannerBotaoProx = await driver.wait(until.elementLocated(By.className('carousel-control-next')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", BannerBotaoProx);
        BannerBotaoProx.click();
        await driver.sleep(1000);
        console.log("--> Sucesso: Botão de navegação próximo do banner clicado.");

        console.log("\\n=== Iniciando Teste 03: Botão anterior das categorias ===");
        let CategoriasBotaoAnt = await driver.wait(until.elementLocated(By.id('carousel-prev-categorias')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", CategoriasBotaoAnt);
        CategoriasBotaoAnt.click();
        await driver.sleep(1000);
        console.log("--> Sucesso: Botão de navegação anterior das categorias clicado.");

        console.log("\\n=== Iniciando Teste 04: Botão próximo das categorias ===");
        let CategoriasBotaoProx = await driver.wait(until.elementLocated(By.id('carousel-next-categorias')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", CategoriasBotaoProx);
        CategoriasBotaoProx.click();
        await driver.sleep(1000);
        console.log("--> Sucesso: Botão de navegação próximo das categorias clicado.");

        console.log("\\n=== Iniciando Teste 05: Botão de compra do produto ===");
        let botaoCompras = await driver.wait(until.elementLocated(By.id('botao-teste-compra')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", botaoCompras);
        botaoCompras.click();
        await driver.sleep(1000);
        console.log("--> Sucesso: Botão de compra do produto clicado.");
        let alert = await driver.switchTo().alert();
        await alert.accept();
        await driver.sleep(1000);

        console.log("\\n=== Iniciando Teste 06: Link do Carrinho ===");
        let linkCarrinho = await driver.wait(until.elementLocated(By.className('carrinho')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", linkCarrinho);
        linkCarrinho.click();
        await driver.sleep(2000);
        console.log("--> Sucesso: Página do carrinho acessada .");
        await driver.navigate().back();

        console.log("\\n=== Iniciando Teste 07: Link do Login ===");
        let linkLogin = await driver.wait(until.elementLocated(By.className('perfil')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", linkLogin);
        linkLogin.click();
        await driver.sleep(2000);
        console.log("--> Sucesso: Página do login acessada .");
        await driver.navigate().back();
    } 
    catch(erro){
        console.log("!!! OCORREU UM ERRO NO TESTE !!!")
        console.error("Motivo do erro: ", erro);
    } finally{
        console.log("\nTestes concluidos. Finalizando o navegador.");
        await driver.sleep(3000);
        await driver.quit();
    }
}
IniciarTestes();