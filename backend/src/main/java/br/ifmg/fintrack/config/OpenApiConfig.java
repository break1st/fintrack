package br.ifmg.fintrack.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Metadados da documentacao OpenAPI/Swagger (mesmo padrao do questionarios-2026). */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI fintrackOpenAPI() {
        return new OpenAPI().info(new Info()
                .title("FinTrack API")
                .description("API de controle de financas pessoais - IFMG")
                .version("v1"));
    }
}
