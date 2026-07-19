# frozen_string_literal: true

Gem::Specification.new do |spec|
  spec.name          = "jekyll-theme-anodize"
  spec.version       = "0.1.0"
  spec.authors       = ["Adam Xu"]
  spec.email         = ["adam@tinyfish.io"]

  spec.summary       = "A dark, green-accented Jekyll theme for documentation."
  spec.description   = "Anodize is a dark documentation theme for Jekyll: a " \
                       "grouped chapter rail, serif headings against mono " \
                       "metadata, callouts, code blocks with copy buttons, " \
                       "and prev/next chapter navigation."
  spec.homepage      = "https://github.com/AdamEXu/jekyll-theme-anodize"
  spec.license       = "MIT"

  spec.files = `git ls-files -z`.split("\x0").select do |f|
    f.match(%r!^((_(includes|layouts|sass)|assets)/|(LICENSE|README)((\.(txt|md|markdown)|$)))!i)
  end

  spec.required_ruby_version = ">= 2.7.0"

  spec.add_runtime_dependency "jekyll", ">= 3.9", "< 5.0"
  spec.add_runtime_dependency "jekyll-feed", "~> 0.17"
  spec.add_runtime_dependency "jekyll-seo-tag", "~> 2.8"
  spec.add_runtime_dependency "jekyll-sitemap", "~> 1.4"

  spec.add_development_dependency "bundler"
end
