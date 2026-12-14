import { Request, Response } from 'express'
import fs from 'fs'
import path from 'path'

const settingsPath = path.join(__dirname, '..', 'data', 'settings.json')

export async function getSettings(req: Request, res: Response) {
  try {
    if (fs.existsSync(settingsPath)) {
      const data = fs.readFileSync(settingsPath, 'utf8')
      res.json(JSON.parse(data))
    } else {
      res.json({
        title: 'Nuestra historia: el arte textil que nace en los Andes',
        subtitle: 'ARAMAYUS: el arte de los Andes tejido en cada creación.',
        description:
          'Somos una pareja de esposos artesanos cusqueños que desde hace más de 20 años convierte fibras naturales de alpaca en piezas que expresan arte, identidad y tradición.',
        mission:
          'Transformar la noble fibra de alpaca, nacida en los Andes, en prendas de vestir que integren arte, diseño, identidad y responsabilidad ambiental.',
        vision:
          'Ser una marca internacional referente en moda consciente y diseño artesanal, reconocida por llevar al mundo la nobleza de la fibra de alpaca y la riqueza cultural de los Andes.',
        image: '/images/brand/manos-tejiendo-alpaca.webp',
      })
    }
  } catch (error) {
    res.status(500).json({ message: 'Error loading settings' })
  }
}

export async function updateSettings(req: Request, res: Response) {
  try {
    const data = req.body
    const current = fs.existsSync(settingsPath) ? JSON.parse(fs.readFileSync(settingsPath, 'utf8')) : {}
    const updated = { ...current, ...data }
    
    fs.mkdirSync(path.dirname(settingsPath), { recursive: true })
    fs.writeFileSync(settingsPath, JSON.stringify(updated, null, 2))
    
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: 'Error saving settings' })
  }
}
