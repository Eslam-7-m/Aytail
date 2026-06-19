import LightRays from '../LightRays';
import logo from '../../assets/imgs/Aytail.png';
import RotatingText from '../RotatingText';

export default function Hero() {
  return (
    <section className='relative min-h-screen overflow-hidden  text-white '>
      {/* Background Rays */}
      <div className='absolute inset-0'>
        <LightRays
          raysOrigin='top-center'
          raysColor='#ffffff'
          raysSpeed={1}
          lightSpread={0.3}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
      </div>

      {/* Hero Content */}
      <div className='relative z-10 flex min-h-screen flex-col items-center justify-center px-4'>
        <img src={logo} alt='Aytail Logo' className='h-64 w-64 mt-3' />

        <h1 className='max-w-4xl text-center text-5xl font-bold leading-tight md:text-7xl'>
          The first company in Egypt
        </h1>
        <div className='flex justify-center items-center'>
          <span className='text-2xl font-semibold text-red-600 mr-5'>
            Specialized in fashion retail for
          </span>

          <RotatingText
            texts={['Any Service', 'Any Vision', 'Any solution', 'Anytime']}
            mainClassName='px-2 sm:px-2 md:px-3 border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl text-white overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg'
            staggerFrom='last'
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-120%' }}
            staggerDuration={0.025}
            splitLevelClassName='overflow-hidden pb-0.5 sm:pb-1 md:pb-1'
            transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            rotationInterval={2000}
            splitBy='characters'
            auto
            loop
          />
        </div>
        {/* <p className='text-center'>
          <span className='text-2xl font-semibold text-red-600'>
            Specialized
          </span>
          <br />
          in
          <br />
          <div className=' rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl'>
            fashion retail for Any Service, Any Vision, Any solution, Anytime
          </div>
        </p> */}

        {/* <div className='mt-10 flex gap-4'>
          <button className='rounded-xl bg-white px-8 py-4 font-semibold text-black'>
            Get Started
          </button>

          <button className='rounded-xl border border-white/10 bg-white/5 px-8 py-4 backdrop-blur-xl'>
            Learn More
          </button>
        </div> */}
      </div>
    </section>
  );
}
