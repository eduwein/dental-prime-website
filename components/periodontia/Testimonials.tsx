'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const testimonials = [
	{
		name: 'Lauri C.',
		text: 'Excelentes profissionais, tanto o Dr. Eduardo quanto a Dr. Vanessa. Muito obrigado pelo carinho e dedicação por me devolverem a vontade de sorrir. Há muito obrigado para a Bianca também. Todos profissionais excelentes.',
		rating: 5,
	},
	{
		name: 'Luciana Dumcke',
		text: 'Profissionalismo e carinho com o paciente. Grata por tudo que tem feito por mim e por minha família!',
		rating: 5,
	},
	{
		name: 'Sil Mazzurana',
		text: 'Amo muito ir no consultório, mãos de fadas que a Dra Vanessa tem, me deixa tranquila e cuida de todos da minha família.',
		rating: 5,
	},
	{
		name: 'Neli Silva',
		text: 'Muito obrigado pelo bom atendimento, muito eficiente e muito humano, adorei já indiquei para amigos e familiares. 🤩🤩🤩.',
		rating: 5,
	},
	{
		name: 'Rochele S.',
		text: 'Poderia dizer que é 10 estrelas. Tratamento sério, responsável e muito humano, confio e recomendo.',
		rating: 5,
	},
	{
		name: 'Thaís Francis',
		text: 'Atendimento maravilhoso desde a recepcionista até aos dentistas...Todos muito carinhosos, educados e prontos em tirar qualquer dúvida. A Dra. Vanessa e o Dr. Eduardo são muito queridos e ótimos profissionais. Estou fazendo um tratamento ortodôntico e super recomendo a Clínica Dental Prime!',
		rating: 5,
	},
	{
		name: 'Gisa Oliveira',
		text: 'Um atendimento maravilhoso desde a recepção até o dentista todos super atenciosos. Serviço de qualidade. Eu super recomendo',
		rating: 5,
	},
	{
		name: 'Letícia Heldt Silveira',
		text: 'Os profissionais Eduardo e Vanessa são realmente incríveis, bem como sua equipe. Atuam com maestria! Sou paciente há 10 anos e sempre fui muito bem atendida e o trabalho realizado com profissionalismo, cuidado e carinho. Parabéns e muito sucesso sempre! Vocês merecem!!',
		rating: 5,
	},
	{
		name: 'Rafael C.',
		text: 'Muito bom. Pessoas muito educadas e fazem seu trabalho com maestria. Recomendo muito!!!',
		rating: 5,
	},
	{
		name: 'Maurício P.',
		text: 'Quero registrar o meu agradecimento à equipe da Dental Prime. Ao longo dos anos, sempre fui atendido com atenção, carinho, e, sobretudo, com muita competência. Certamente, é uma das melhores clínicas da Região Metropolitana de Porto Alegre. Recomendo sem ressalvas.',
		rating: 5,
	},
	{
		name: 'Vinícius',
		text: 'Ao decorrer do tempo em que estou fazendo tratamento, pude ver o quanto estou cada vez mais sendo bem atendido e tratado lá! Parabéns pessoal, sucesso sempre!!',
		rating: 5,
	},
	{
		name: 'Valéria C.',
		text: 'Competência, honestidade, carinho, são algumas das qualidades dos profissionais da Dental Prime (Drs. Eduardo e Vanessa). Tive um acolhimento que nunca tive em outro consultório dentário. Gostaria muito de agradecer por terem me trazido de volta meu sorriso. Recomendo, NOTA 1.000!!',
		rating: 5,
	},
];

export default function Testimonials() {
	const [currentIndex, setCurrentIndex] = useState(0);
	const testimonialsPerPage = 3;
	const maxIndex = Math.ceil(testimonials.length / testimonialsPerPage) - 1;
	const googleMapsLink = process.env.NEXT_PUBLIC_GOOGLE_MAPS_LINK || 'https://www.google.com/maps';
	const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
	const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.1 });

	const nextSlide = () => {
		setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
	};

	const prevSlide = () => {
		setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
	};

	const currentTestimonials = testimonials.slice(
		currentIndex * testimonialsPerPage,
		(currentIndex + 1) * testimonialsPerPage
	);

	return (
		<section id="depoimentos" className="min-h-screen flex flex-col justify-center py-12 md:py-20 lg:py-24" style={{ backgroundColor: '#e3d0c9' }}>
				<div className="container mx-auto px-4 sm:px-6">
					<div 
						ref={headerRef as React.RefObject<HTMLDivElement>}
						className={`text-center mb-8 md:mb-12 lg:mb-16 space-y-2 md:space-y-4 transition-all duration-700 ease-out ${
							headerVisible ? 'scroll-visible' : 'scroll-hidden'
						}`}
					>
						<h2 className="text-3xl md:text-4xl font-light text-gray-900 drop-shadow-md" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
							O que dizem nossos pacientes
						</h2>
						<p className="text-sm md:text-base text-gray-800 max-w-2xl mx-auto font-medium drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.6)' }}>
							Avaliações reais do Google • A satisfação de quem confia em nosso trabalho
						</p>
					</div>

					{/* Carousel */}
					<div className="relative">
						<div 
							ref={cardsRef as React.RefObject<HTMLDivElement>}
							className={`grid md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-6 md:mb-8 stagger-children transition-all duration-700 ease-out ${
								cardsVisible ? 'scroll-visible' : 'scroll-hidden'
							}`}
						>
							{currentTestimonials.map((testimonial, index) => (
								<div
									key={currentIndex * testimonialsPerPage + index}
									className="bg-white/95 backdrop-blur-sm rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-white/30"
								>
									<div className="flex gap-1 mb-3 md:mb-4">
										{[...Array(testimonial.rating)].map((_, i) => (
											<Star
												key={i}
												className="text-peach-500 fill-peach-500"
												size={16}
											/>
										))}
									</div>
									<p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4 md:mb-6 font-medium">
										{testimonial.text}
									</p>
									<div className="text-sm md:text-base font-semibold text-gray-900">
										{testimonial.name}
									</div>
								</div>
							))}
						</div>

						{/* Navigation Buttons */}
						<div className="flex items-center justify-center gap-3 md:gap-4">
							<button
								onClick={prevSlide}
								className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 hover:bg-white backdrop-blur-sm flex items-center justify-center transition-all border border-white/50 hover:scale-110 shadow-lg"
								aria-label="Depoimento anterior"
							>
								<ChevronLeft className="text-peach-500" size={20} />
							</button>

							{/* Dots Indicator */}
							<div className="flex gap-1.5 md:gap-2">
								{[...Array(maxIndex + 1)].map((_, index) => (
									<button
										key={index}
										onClick={() => setCurrentIndex(index)}
										className={`transition-all ${
											index === currentIndex
												? 'w-6 md:w-8 h-2.5 md:h-3 bg-white shadow-md'
												: 'w-2.5 md:w-3 h-2.5 md:h-3 bg-white/60 hover:bg-white/80'
										} rounded-full`}
										aria-label={`Ir para slide ${index + 1}`}
									/>
								))}
							</div>

							<button
								onClick={nextSlide}
								className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 hover:bg-white backdrop-blur-sm flex items-center justify-center transition-all border border-white/50 hover:scale-110 shadow-lg"
								aria-label="Próximo depoimento"
							>
								<ChevronRight className="text-peach-500" size={20} />
							</button>
						</div>
					</div>

					<div className="mt-8 md:mt-12 lg:mt-16 space-y-6 md:space-y-8">
						{/* Botão para ver todas as avaliações no Google */}
						<div className="flex justify-center">
							<a
								href={googleMapsLink}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-gray-900 px-6 py-3 md:px-8 md:py-4 rounded-full font-medium text-sm md:text-base transition-all shadow-lg hover:shadow-xl hover:scale-105 border border-white/50"
							>
								<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
									<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
									<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
									<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
									<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
								</svg>
								Ver todas as avaliações no Google
								<ExternalLink size={18} />
							</a>
						</div>

						{/* CTA de agendamento */}
						<div className="flex justify-center">
							<div className="max-w-sm w-full">
								<div className="bg-white/95 backdrop-blur-sm rounded-xl md:rounded-2xl p-6 md:p-8 border border-white/30 text-center shadow-lg">
									<p className="text-gray-800 text-base md:text-lg mb-5 md:mb-6 font-medium">
										Pronto para transformar seu sorriso?
									</p>
									<div className="flex justify-center">
										<WhatsAppCTA size="medium" text="Agendar Minha Consulta" />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
	);
}
